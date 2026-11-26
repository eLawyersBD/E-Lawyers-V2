import { DurableObject } from "cloudflare:workers";

export type SlotLockRecord = {
  time_slot: string;
  status: "held" | "booked";
  client_email: string;
  appointment_id: string | null;
  expires_at: number | null;
  updated_at: number;
};

export interface SlotActionResult {
  ok: boolean;
  reason?: string;
  slot?: SlotLockRecord;
}

/**
 * Coordinates atomic appointment slot locking for a single consultant + date.
 * Always address via: env.BOOKING_LOCKS.getByName(`${consultantId}:${date}`)
 */
export class AppointmentSlotLocker extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(`
        CREATE TABLE IF NOT EXISTS slot_locks (
          time_slot TEXT PRIMARY KEY,
          status TEXT NOT NULL CHECK (status IN ('held', 'booked')),
          client_email TEXT NOT NULL,
          appointment_id TEXT,
          expires_at INTEGER,
          updated_at INTEGER NOT NULL
        )
      `);
    });
  }

  private pruneExpired(now: number): void {
    this.ctx.storage.sql.exec(
      "DELETE FROM slot_locks WHERE status = 'held' AND expires_at IS NOT NULL AND expires_at <= ?",
      now
    );
  }

  private async syncNextAlarm(): Promise<void> {
    const next = this.ctx.storage.sql
      .exec<{ next_expiry: number | null }>(
        "SELECT MIN(expires_at) AS next_expiry FROM slot_locks WHERE status = 'held' AND expires_at IS NOT NULL"
      )
      .one();

    if (next.next_expiry !== null) {
      await this.ctx.storage.setAlarm(next.next_expiry);
    } else {
      await this.ctx.storage.deleteAlarm();
    }
  }

  async listSlots(): Promise<SlotLockRecord[]> {
    const now = Date.now();
    this.pruneExpired(now);
    return this.ctx.storage.sql
      .exec<SlotLockRecord>(
        "SELECT time_slot, status, client_email, appointment_id, expires_at, updated_at FROM slot_locks ORDER BY time_slot ASC"
      )
      .toArray();
  }

  async holdSlot(
    timeSlot: string,
    clientEmail: string,
    holdMinutes = 10
  ): Promise<SlotActionResult> {
    const now = Date.now();
    const clampedMinutes = Math.min(Math.max(holdMinutes, 1), 60);
    const expiresAt = now + clampedMinutes * 60_000;

    this.pruneExpired(now);

    const existing = this.ctx.storage.sql
      .exec<SlotLockRecord>(
        "SELECT time_slot, status, client_email, appointment_id, expires_at, updated_at FROM slot_locks WHERE time_slot = ?",
        timeSlot
      )
      .toArray()[0];

    if (existing) {
      if (existing.status === "booked") {
        return { ok: false, reason: "Slot is already booked", slot: existing };
      }
      if (existing.client_email.toLowerCase() !== clientEmail.toLowerCase()) {
        return {
          ok: false,
          reason: "Slot is temporarily held by another client",
          slot: existing,
        };
      }
    }

    this.ctx.storage.sql.exec(
      `INSERT INTO slot_locks (time_slot, status, client_email, appointment_id, expires_at, updated_at)
       VALUES (?, 'held', ?, NULL, ?, ?)
       ON CONFLICT(time_slot) DO UPDATE SET
         status = 'held',
         client_email = excluded.client_email,
         expires_at = excluded.expires_at,
         updated_at = excluded.updated_at`,
      timeSlot,
      clientEmail,
      expiresAt,
      now
    );

    const slot = this.ctx.storage.sql
      .exec<SlotLockRecord>(
        "SELECT time_slot, status, client_email, appointment_id, expires_at, updated_at FROM slot_locks WHERE time_slot = ?",
        timeSlot
      )
      .one();

    await this.syncNextAlarm();
    return { ok: true, slot };
  }

  async confirmSlot(
    timeSlot: string,
    appointmentId: string,
    clientEmail: string
  ): Promise<SlotActionResult> {
    const now = Date.now();
    this.pruneExpired(now);

    const existing = this.ctx.storage.sql
      .exec<SlotLockRecord>(
        "SELECT time_slot, status, client_email, appointment_id, expires_at, updated_at FROM slot_locks WHERE time_slot = ?",
        timeSlot
      )
      .toArray()[0];

    if (existing) {
      if (existing.status === "booked") {
        if (existing.appointment_id === appointmentId) {
          return { ok: true, slot: existing };
        }
        return { ok: false, reason: "Slot is already booked", slot: existing };
      }
      if (existing.client_email.toLowerCase() !== clientEmail.toLowerCase()) {
        return {
          ok: false,
          reason: "Slot is temporarily held by another client",
          slot: existing,
        };
      }
    }

    this.ctx.storage.sql.exec(
      `INSERT INTO slot_locks (time_slot, status, client_email, appointment_id, expires_at, updated_at)
       VALUES (?, 'booked', ?, ?, NULL, ?)
       ON CONFLICT(time_slot) DO UPDATE SET
         status = 'booked',
         client_email = excluded.client_email,
         appointment_id = excluded.appointment_id,
         expires_at = NULL,
         updated_at = excluded.updated_at`,
      timeSlot,
      clientEmail,
      appointmentId,
      now
    );

    const slot = this.ctx.storage.sql
      .exec<SlotLockRecord>(
        "SELECT time_slot, status, client_email, appointment_id, expires_at, updated_at FROM slot_locks WHERE time_slot = ?",
        timeSlot
      )
      .one();

    await this.syncNextAlarm();
    return { ok: true, slot };
  }

  async releaseSlot(timeSlot: string): Promise<SlotActionResult> {
    this.ctx.storage.sql.exec(
      "DELETE FROM slot_locks WHERE time_slot = ?",
      timeSlot
    );
    await this.syncNextAlarm();
    return { ok: true };
  }

  async alarm(): Promise<void> {
    const now = Date.now();
    this.pruneExpired(now);
    await this.syncNextAlarm();
  }
}

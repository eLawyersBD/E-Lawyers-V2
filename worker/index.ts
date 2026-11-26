import { AppointmentSlotLocker } from "./appointmentSlotLocker";

export { AppointmentSlotLocker };

const DEFAULT_API_ORIGIN =
  "https://us-central1-elawyers-portal-v2.cloudfunctions.net/api";
const CAREERS_REDIRECT_URL = "https://blog.accounticca.com/Careers";
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

type WorkerEnv = Env & {
  ADMIN_TOKEN?: string;
  ADMIN_USERNAME?: string;
  ADMIN_PASSWORD?: string;
};

const ALLOWED_CORS_ORIGINS = new Set([
  "https://elawyersbd.com",
  "https://www.elawyersbd.com",
  "https://blog.elawyersbd.com",
]);

function getCorsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get("origin") || "";
  if (
    ALLOWED_CORS_ORIGINS.has(origin) ||
    origin.startsWith("http://localhost:") ||
    origin.startsWith("http://127.0.0.1:")
  ) {
    return {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      Vary: "Origin",
    };
  }
  return {};
}

function jsonResponse(
  data: unknown,
  status = 200,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...extraHeaders,
    },
  });
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array | null {
  try {
    const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  } catch {
    return null;
  }
}

async function constantTimeEqual(a: string, b: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(a)),
    crypto.subtle.digest("SHA-256", enc.encode(b)),
  ]);
  const ba = new Uint8Array(ha);
  const bb = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < ba.length; i++) diff |= ba[i] ^ bb[i];
  return diff === 0;
}

async function signHmac(message: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return toBase64Url(new Uint8Array(sig));
}

async function createAdminSession(username: string, secret: string) {
  const expiresAt = Date.now() + 24 * 60 * 60 * 1000;
  const payloadStr = toBase64Url(
    new TextEncoder().encode(JSON.stringify({ u: username, exp: expiresAt }))
  );
  const sig = await signHmac(payloadStr, secret);
  return { token: `${payloadStr}.${sig}`, expiresAt };
}

async function verifyAdminRequest(request: Request, env: WorkerEnv): Promise<boolean> {
  const provided = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "").trim();
  if (!provided) return false;

  if (env.ADMIN_TOKEN && (await constantTimeEqual(provided, env.ADMIN_TOKEN))) {
    return true;
  }

  const signingSecret = env.ADMIN_TOKEN || env.ADMIN_PASSWORD;
  if (!signingSecret) return false;

  const parts = provided.split(".");
  if (parts.length !== 2) return false;
  const [payloadStr, sig] = parts;
  const expectedSig = await signHmac(payloadStr, signingSecret);
  if (!(await constantTimeEqual(sig, expectedSig))) return false;

  const raw = fromBase64Url(payloadStr);
  if (!raw) return false;
  try {
    const parsed = JSON.parse(new TextDecoder().decode(raw)) as { u?: string; exp?: number };
    return Boolean(parsed.u && typeof parsed.exp === "number" && parsed.exp > Date.now());
  } catch {
    return false;
  }
}

function inferRequestType(
  rawType?: string,
  consultant?: string,
  sourcePage?: string,
  subject?: string
): string {
  if (rawType && rawType.trim()) return rawType.trim();
  if (consultant && consultant.trim()) return "Consultation";
  const hint = `${sourcePage || ""} ${subject || ""}`.toLowerCase();
  if (hint.includes("trade-license") || hint.includes("trade license")) return "Trade License";
  if (hint.includes("rjsc")) return "RJSC Registration";
  if (hint.includes("academy") || hint.includes("course")) return "Academy Enrollment";
  if (hint.includes("newsletter") || hint.includes("blog.")) return "Newsletter Subscription";
  return "Contact Inquiry";
}

function safeJsonParse(raw: string | null | undefined): Record<string, unknown> | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120) || "file";
}

function getSlotStub(env: Env, consultantId: string, date: string) {
  return env.BOOKING_LOCKS.getByName(`${consultantId}:${date}`);
}

async function handleCloudflareApi(
  request: Request,
  env: Env,
  url: URL
): Promise<Response> {
  const pathname = url.pathname;
  const method = request.method;

  // ── GET /api/cf/health ──────────────────────────────────────────────
  if (pathname === "/api/cf/health" && method === "GET") {
    const dbCheck = await env.DB.prepare("SELECT 1 AS ok").first<{ ok: number }>();
    return jsonResponse({
      status: "ok",
      bindings: {
        d1: dbCheck?.ok === 1,
        r2: Boolean(env.UPLOADS),
        durableObjects: Boolean(env.BOOKING_LOCKS),
      },
      timestamp: new Date().toISOString(),
    });
  }

  // ── Appointment Slot Locking (Durable Objects + D1) ─────────────────
  if (pathname === "/api/cf/slots" && method === "GET") {
    const consultantId = url.searchParams.get("consultantId")?.trim();
    const date = url.searchParams.get("date")?.trim();
    if (!consultantId || !date) {
      return jsonResponse(
        { error: "Missing required query params: consultantId and date" },
        400
      );
    }

    const stub = getSlotStub(env, consultantId, date);
    const slots = await stub.listSlots();
    return jsonResponse({ consultantId, date, slots });
  }

  if (pathname === "/api/cf/slots/hold" && method === "POST") {
    const body = (await request.json().catch(() => null)) as {
      consultantId?: string;
      date?: string;
      timeSlot?: string;
      clientEmail?: string;
      holdMinutes?: number;
    } | null;

    if (!body?.consultantId || !body?.date || !body?.timeSlot || !body?.clientEmail) {
      return jsonResponse(
        { error: "Required fields: consultantId, date, timeSlot, clientEmail" },
        400
      );
    }

    const stub = getSlotStub(env, body.consultantId, body.date);
    const result = await stub.holdSlot(
      body.timeSlot,
      body.clientEmail,
      body.holdMinutes ?? 10
    );
    return jsonResponse(result, result.ok ? 200 : 409);
  }

  if (pathname === "/api/cf/slots/confirm" && method === "POST") {
    const body = (await request.json().catch(() => null)) as {
      appointmentId?: string;
      consultantId?: string;
      serviceId?: string;
      date?: string;
      timeSlot?: string;
      appointmentType?: string;
      clientName?: string;
      clientEmail?: string;
      clientPhone?: string;
      companyName?: string;
      notes?: string;
      invoiceId?: string;
    } | null;

    if (
      !body?.consultantId ||
      !body?.date ||
      !body?.timeSlot ||
      !body?.clientName ||
      !body?.clientEmail
    ) {
      return jsonResponse(
        {
          error:
            "Required fields: consultantId, date, timeSlot, clientName, clientEmail",
        },
        400
      );
    }

    const appointmentId =
      body.appointmentId?.trim() || `APT-${Date.now()}-${crypto.randomUUID().slice(0, 6)}`;

    // 1. Atomically lock the slot in the consultant-day Durable Object first
    const stub = getSlotStub(env, body.consultantId, body.date);
    const lockResult = await stub.confirmSlot(
      body.timeSlot,
      appointmentId,
      body.clientEmail
    );

    if (!lockResult.ok) {
      return jsonResponse(lockResult, 409);
    }

    // 2. Persist the appointment record in D1 for querying/admin dashboards
    try {
      await env.DB.prepare(
        `INSERT INTO appointments (
          id, consultant_id, service_id, appointment_date, time_slot,
          appointment_type, status, client_name, client_email, client_phone,
          company_name, notes, invoice_id
        ) VALUES (?, ?, ?, ?, ?, ?, 'confirmed', ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          status = 'confirmed',
          updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`
      )
        .bind(
          appointmentId,
          body.consultantId,
          body.serviceId ?? null,
          body.date,
          body.timeSlot,
          body.appointmentType ?? "free",
          body.clientName,
          body.clientEmail,
          body.clientPhone ?? "",
          body.companyName ?? null,
          body.notes ?? null,
          body.invoiceId ?? null
        )
        .run();
    } catch (err) {
      // Roll back the DO lock if D1 persistence fails
      await stub.releaseSlot(body.timeSlot);
      console.error("D1 insert failed for appointment, released DO lock:", err);
      return jsonResponse({ error: "Failed to persist appointment" }, 500);
    }

    return jsonResponse(
      { ok: true, appointmentId, slot: lockResult.slot },
      201
    );
  }

  if (pathname === "/api/cf/slots/release" && method === "POST") {
    const body = (await request.json().catch(() => null)) as {
      consultantId?: string;
      date?: string;
      timeSlot?: string;
      appointmentId?: string;
    } | null;

    if (!body?.consultantId || !body?.date || !body?.timeSlot) {
      return jsonResponse(
        { error: "Required fields: consultantId, date, timeSlot" },
        400
      );
    }

    const stub = getSlotStub(env, body.consultantId, body.date);
    await stub.releaseSlot(body.timeSlot);

    if (body.appointmentId) {
      await env.DB.prepare(
        "UPDATE appointments SET status = 'cancelled', updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?"
      )
        .bind(body.appointmentId)
        .run();
    }

    return jsonResponse({ ok: true });
  }

  // ── Submissions (D1) ────────────────────────────────────────────────
  if (pathname === "/api/cf/submissions" && method === "POST") {
    const body = (await request.json().catch(() => null)) as {
      name?: string;
      email?: string;
      phone?: string;
      subject?: string;
      consultant?: string;
      dateTime?: string;
      message?: string;
      utm_source?: string;
      utm_medium?: string;
      utm_campaign?: string;
      utm_term?: string;
      utm_content?: string;
    } | null;

    if (!body?.name || !body?.email || !body?.message) {
      return jsonResponse(
        { error: "Missing required fields: name, email, message" },
        400
      );
    }

    const res = await env.DB.prepare(
      `INSERT INTO submissions (
        name, email, phone, subject, consultant, date_time, message,
        utm_source, utm_medium, utm_campaign, utm_term, utm_content
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      RETURNING id, created_at`
    )
      .bind(
        body.name,
        body.email,
        body.phone ?? "",
        body.subject ?? "General Inquiry",
        body.consultant ?? null,
        body.dateTime ?? null,
        body.message,
        body.utm_source ?? null,
        body.utm_medium ?? null,
        body.utm_campaign ?? null,
        body.utm_term ?? null,
        body.utm_content ?? null
      )
      .first<{ id: number; created_at: string }>();

    return jsonResponse({ success: true, submission: res }, 201);
  }

  if (pathname === "/api/cf/submissions" && method === "GET") {
    // Protect admin reads with a Workers secret when configured
    const expectedToken = (env as Env & { ADMIN_TOKEN?: string }).ADMIN_TOKEN;
    if (!expectedToken) {
      return jsonResponse(
        { error: "ADMIN_TOKEN secret is not configured on this Worker" },
        503
      );
    }
    const provided = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
    if (provided !== expectedToken) {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }

    const { results } = await env.DB.prepare(
      "SELECT * FROM submissions ORDER BY id DESC LIMIT 200"
    ).all();
    return jsonResponse({ submissions: results });
  }

  // ── Document Uploads (R2 + D1 metadata) ─────────────────────────────
  if (pathname === "/api/cf/uploads" && method === "POST") {
    const formData = await request.formData().catch(() => null);
    const file = formData?.get("file");
    if (!(file instanceof File)) {
      return jsonResponse({ error: "Multipart form field 'file' is required" }, 400);
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      return jsonResponse({ error: "File exceeds 10 MB limit" }, 413);
    }

    const relatedType = String(formData?.get("relatedType") || "general").slice(0, 64);
    const relatedId = formData?.get("relatedId")
      ? String(formData.get("relatedId")).slice(0, 128)
      : null;
    const ownerEmail = formData?.get("ownerEmail")
      ? String(formData.get("ownerEmail")).slice(0, 200)
      : null;

    const id = crypto.randomUUID();
    const safeName = sanitizeFilename(file.name);
    const objectKey = `${relatedType}/${id}-${safeName}`;
    const contentType = file.type || "application/octet-stream";

    await env.UPLOADS.put(objectKey, file.stream(), {
      httpMetadata: { contentType },
      customMetadata: {
        documentId: id,
        relatedType,
        ...(relatedId ? { relatedId } : {}),
      },
    });

    await env.DB.prepare(
      `INSERT INTO documents (id, object_key, filename, content_type, size_bytes, related_type, related_id, owner_email)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(id, objectKey, safeName, contentType, file.size, relatedType, relatedId, ownerEmail)
      .run();

    return jsonResponse(
      {
        success: true,
        document: { id, objectKey, filename: safeName, contentType, sizeBytes: file.size },
      },
      201
    );
  }

  if (pathname.startsWith("/api/cf/uploads/") && method === "GET") {
    const objectKey = decodeURIComponent(pathname.slice("/api/cf/uploads/".length));
    if (!objectKey) {
      return jsonResponse({ error: "Missing object key" }, 400);
    }

    const obj = await env.UPLOADS.get(objectKey);
    if (!obj) {
      return jsonResponse({ error: "File not found" }, 404);
    }

    const headers = new Headers();
    obj.writeHttpMetadata(headers);
    headers.set("etag", obj.httpEtag);
    return new Response(obj.body, { headers });
  }

  return jsonResponse({ error: "Not Found" }, 404);
}

async function handleUnifiedApi(
  request: Request,
  env: WorkerEnv,
  url: URL
): Promise<Response | null> {
  const pathname = url.pathname.replace(/\/+$/, "") || "/";
  const method = request.method;
  const corsHeaders = getCorsHeaders(request);

  // CORS preflight for cross-origin forms (e.g., blog.elawyersbd.com newsletter)
  if (
    method === "OPTIONS" &&
    (pathname === "/api/newsletter" ||
      pathname === "/api/requests/intake" ||
      pathname === "/api/contact-submit")
  ) {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  // ── POST /api/contact-submit (Contact, Services, RJSC, Trade License) ──
  if (pathname === "/api/contact-submit" && method === "POST") {
    const body = (await request.json().catch(() => null)) as Record<string, any> | null;
    if (!body) {
      return jsonResponse({ error: "Invalid JSON payload" }, 400, corsHeaders);
    }
    if (body.honeypot) {
      return jsonResponse({ success: true }, 200, corsHeaders);
    }

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const message = String(body.message || body.details || "").trim();
    if (!name || (!email && !phone) || !message) {
      return jsonResponse(
        { error: "Name, contact (email or phone), and message are required." },
        400,
        corsHeaders
      );
    }

    const requestId = `EL-CNT-${Date.now()}-${crypto.randomUUID().slice(0, 6)}`;
    const sourcePage = String(
      body.sourcePage || request.headers.get("referer") || "https://elawyersbd.com"
    ).slice(0, 500);
    const subject = String(body.subject || body.service || "General Inquiry").trim();
    const consultant = body.consultant ? String(body.consultant).trim() : null;
    const dateTime = body.dateTime ? String(body.dateTime).trim() : null;
    const requestType = inferRequestType(body.requestType, consultant || undefined, sourcePage, subject);
    const priority = consultant ? "High" : "Medium";

    const utmPayload = body.utm || {
      source: body.utm_source ?? null,
      medium: body.utm_medium ?? null,
      campaign: body.utm_campaign ?? null,
      term: body.utm_term ?? null,
      content: body.utm_content ?? null,
    };

    const reserved = new Set([
      "name", "email", "phone", "subject", "service", "consultant", "dateTime",
      "message", "details", "honeypot", "sourcePage", "requestType", "utm",
      "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
    ]);
    const extraFields: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(body)) {
      if (!reserved.has(k) && v !== undefined && v !== null && v !== "") {
        extraFields[k] = v;
      }
    }

    await env.DB.prepare(
      `INSERT INTO website_requests (
        request_id, request_type, name, email, phone, subject,
        consultant, meeting_date_time, message, status, priority,
        source_page, utm_json, extra_fields_json, notion_sync_status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', ?, ?, ?, ?, 'disabled')`
    )
      .bind(
        requestId,
        requestType,
        name,
        email || null,
        phone || null,
        subject,
        consultant,
        dateTime,
        message,
        priority,
        sourcePage,
        JSON.stringify(utmPayload),
        Object.keys(extraFields).length > 0 ? JSON.stringify(extraFields) : null
      )
      .run();

    return jsonResponse({ success: true, requestId, requestType }, 201, corsHeaders);
  }

  // ── POST /api/requests/intake (Unified Website Requests) ────────────
  if (pathname === "/api/requests/intake" && method === "POST") {
    const body = (await request.json().catch(() => null)) as Record<string, any> | null;
    if (!body) {
      return jsonResponse({ error: "Invalid JSON payload" }, 400, corsHeaders);
    }

    const name = String(body.name || "").trim();
    if (!name) {
      return jsonResponse({ error: "Field 'name' is required." }, 400, corsHeaders);
    }

    const requestId =
      String(body.requestId || "").trim() ||
      `EL-REQ-${Date.now()}-${crypto.randomUUID().slice(0, 6)}`;
    const sourcePage = String(
      body.sourcePage || request.headers.get("referer") || "https://elawyersbd.com"
    ).slice(0, 500);
    const requestType = inferRequestType(
      body.requestType,
      body.consultant,
      sourcePage,
      body.subject
    );

    await env.DB.prepare(
      `INSERT INTO website_requests (
        request_id, request_type, name, email, phone, subject,
        consultant, meeting_date_time, meeting_link, message,
        status, priority, source_page, utm_json, extra_fields_json, notion_sync_status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'disabled')
      ON CONFLICT(request_id) DO UPDATE SET
        request_type = excluded.request_type,
        name = excluded.name,
        email = COALESCE(excluded.email, website_requests.email),
        phone = COALESCE(excluded.phone, website_requests.phone),
        subject = COALESCE(excluded.subject, website_requests.subject),
        consultant = COALESCE(excluded.consultant, website_requests.consultant),
        meeting_date_time = COALESCE(excluded.meeting_date_time, website_requests.meeting_date_time),
        meeting_link = COALESCE(excluded.meeting_link, website_requests.meeting_link),
        message = COALESCE(excluded.message, website_requests.message),
        status = excluded.status,
        priority = excluded.priority,
        extra_fields_json = COALESCE(excluded.extra_fields_json, website_requests.extra_fields_json),
        updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`
    )
      .bind(
        requestId,
        requestType,
        name,
        body.email ? String(body.email).trim() : null,
        body.phone ? String(body.phone).trim() : null,
        body.subject ? String(body.subject).trim() : requestType,
        body.consultant ? String(body.consultant).trim() : null,
        body.meetingDateTime ? String(body.meetingDateTime).trim() : null,
        body.meetingLink ? String(body.meetingLink).trim() : null,
        body.message ? String(body.message).trim() : "",
        body.status ? String(body.status).trim() : "New",
        body.priority ? String(body.priority).trim() : "Medium",
        sourcePage,
        body.utm ? JSON.stringify(body.utm) : null,
        body.extraFields ? JSON.stringify(body.extraFields) : null
      )
      .run();

    return jsonResponse({ success: true, requestId, requestType }, 201, corsHeaders);
  }

  // ── PATCH /api/requests/:id ─────────────────────────────────────────
  if (pathname.startsWith("/api/requests/") && method === "PATCH") {
    const requestId = decodeURIComponent(pathname.slice("/api/requests/".length)).trim();
    const body = (await request.json().catch(() => null)) as Record<string, any> | null;
    if (!requestId || !body) {
      return jsonResponse({ error: "Invalid request update" }, 400, corsHeaders);
    }

    await env.DB.prepare(
      `UPDATE website_requests SET
        status = COALESCE(?, status),
        priority = COALESCE(?, priority),
        meeting_date_time = COALESCE(?, meeting_date_time),
        meeting_link = COALESCE(?, meeting_link),
        message = COALESCE(?, message),
        extra_fields_json = COALESCE(?, extra_fields_json),
        updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
       WHERE request_id = ?`
    )
      .bind(
        body.status ?? null,
        body.priority ?? null,
        body.meetingDateTime ?? null,
        body.meetingLink ?? null,
        body.message ?? null,
        body.extraFields ? JSON.stringify(body.extraFields) : null,
        requestId
      )
      .run();

    return jsonResponse({ success: true, requestId }, 200, corsHeaders);
  }

  // ── POST /api/newsletter (CORS-enabled for blog.elawyersbd.com) ─────
  if (pathname === "/api/newsletter" && method === "POST") {
    const body = (await request.json().catch(() => null)) as Record<string, any> | null;
    const email = String(body?.email || "").trim().toLowerCase();
    if (!email || !email.includes("@")) {
      return jsonResponse({ error: "A valid email address is required." }, 400, corsHeaders);
    }

    const requestId = `EL-NEWS-${Date.now()}-${crypto.randomUUID().slice(0, 6)}`;
    const name = String(body?.name || email.split("@")[0]).trim();
    const sourcePage = String(
      body?.sourcePage || request.headers.get("referer") || "https://blog.elawyersbd.com"
    ).slice(0, 500);
    const topic = String(body?.topic || "Newsletter Subscription").trim();

    await env.DB.prepare(
      `INSERT INTO website_requests (
        request_id, request_type, name, email, phone, subject,
        message, status, priority, source_page, extra_fields_json, notion_sync_status
      ) VALUES (?, 'Newsletter Subscription', ?, ?, ?, ?, ?, 'New', 'Low', ?, ?, 'disabled')`
    )
      .bind(
        requestId,
        name,
        email,
        body?.phone ? String(body.phone).trim() : null,
        topic,
        String(body?.message || `Subscribed to ${topic}`).trim(),
        sourcePage,
        body?.extraFields ? JSON.stringify(body.extraFields) : null
      )
      .run();

    return jsonResponse({ success: true, requestId }, 201, corsHeaders);
  }

  // ── POST /api/admin/login ───────────────────────────────────────────
  if (pathname === "/api/admin/login" && method === "POST") {
    const body = (await request.json().catch(() => null)) as { id?: string; pass?: string } | null;
    const expectedUser = env.ADMIN_USERNAME;
    const expectedPass = env.ADMIN_PASSWORD;
    const signingSecret = env.ADMIN_TOKEN || expectedPass;

    if (!expectedUser || !expectedPass || !signingSecret) {
      return jsonResponse({ error: "Admin credentials are not configured on this Worker." }, 503);
    }

    const providedUser = String(body?.id || "").trim();
    const providedPass = String(body?.pass || "");
    const [userOk, passOk] = await Promise.all([
      constantTimeEqual(providedUser, expectedUser),
      constantTimeEqual(providedPass, expectedPass),
    ]);

    if (!userOk || !passOk) {
      return jsonResponse({ error: "Invalid Username/ID or Password. Access Denied." }, 401);
    }

    const session = await createAdminSession(expectedUser, signingSecret);
    return jsonResponse({
      success: true,
      token: session.token,
      username: expectedUser,
      expiresAt: session.expiresAt,
    });
  }

  // ── GET /api/admin/submissions ──────────────────────────────────────
  if (pathname === "/api/admin/submissions" && method === "GET") {
    if (!(await verifyAdminRequest(request, env))) {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }

    const [reqRows, legacyRows] = await Promise.all([
      env.DB.prepare(
        `SELECT request_id, request_type, name, email, phone, subject, consultant,
                meeting_date_time, meeting_link, message, status, priority,
                source_page, utm_json, extra_fields_json, created_at, updated_at
         FROM website_requests
         ORDER BY created_at DESC
         LIMIT 500`
      ).all<Record<string, any>>(),
      env.DB.prepare(
        `SELECT id, name, email, phone, subject, consultant, date_time, message,
                utm_source, utm_medium, utm_campaign, utm_term, utm_content, created_at
         FROM submissions
         ORDER BY id DESC
         LIMIT 200`
      ).all<Record<string, any>>(),
    ]);

    const normalized = [
      ...(reqRows.results || []).map((r) => ({
        id: r.request_id,
        requestId: r.request_id,
        requestType: r.request_type || "Contact Inquiry",
        timestamp: r.created_at,
        name: r.name || "Unknown",
        email: r.email || "",
        phone: r.phone || "",
        subject: r.subject || r.request_type || "General Inquiry",
        consultant: r.consultant || undefined,
        dateTime: r.meeting_date_time || undefined,
        meetingLink: r.meeting_link || undefined,
        message: r.message || "",
        status: r.status || "New",
        priority: r.priority || "Medium",
        sourcePage: r.source_page || undefined,
        utm: safeJsonParse(r.utm_json),
        extraFields: safeJsonParse(r.extra_fields_json),
        table: "website_requests",
      })),
      ...(legacyRows.results || []).map((r) => ({
        id: `legacy-${r.id}`,
        requestId: `legacy-${r.id}`,
        requestType: r.consultant ? "Consultation" : "Contact Inquiry",
        timestamp: r.created_at,
        name: r.name || "Unknown",
        email: r.email || "",
        phone: r.phone || "",
        subject: r.subject || "General Inquiry",
        consultant: r.consultant || undefined,
        dateTime: r.date_time || undefined,
        meetingLink: undefined,
        message: r.message || "",
        status: "New",
        priority: "Medium",
        sourcePage: undefined,
        utm: r.utm_source
          ? {
              source: r.utm_source,
              medium: r.utm_medium,
              campaign: r.utm_campaign,
              term: r.utm_term,
              content: r.utm_content,
            }
          : null,
        extraFields: null,
        table: "submissions",
      })),
    ].sort((a, b) => String(b.timestamp || "").localeCompare(String(a.timestamp || "")));

    return jsonResponse({ submissions: normalized });
  }

  // ── PATCH / DELETE /api/admin/submissions/:id ───────────────────────
  if (pathname.startsWith("/api/admin/submissions/")) {
    if (!(await verifyAdminRequest(request, env))) {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }

    const id = decodeURIComponent(pathname.slice("/api/admin/submissions/".length)).trim();
    if (!id) {
      return jsonResponse({ error: "Missing submission ID" }, 400);
    }

    if (method === "PATCH") {
      const body = (await request.json().catch(() => null)) as {
        status?: string;
        priority?: string;
      } | null;
      if (!body || (!body.status && !body.priority)) {
        return jsonResponse({ error: "Provide status or priority to update." }, 400);
      }

      await env.DB.prepare(
        `UPDATE website_requests
         SET status = COALESCE(?, status),
             priority = COALESCE(?, priority),
             updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
         WHERE request_id = ?`
      )
        .bind(body.status ?? null, body.priority ?? null, id)
        .run();

      return jsonResponse({ success: true, id });
    }

    if (method === "DELETE") {
      if (id.startsWith("legacy-")) {
        const numericId = Number(id.slice("legacy-".length));
        if (Number.isFinite(numericId)) {
          await env.DB.prepare("DELETE FROM submissions WHERE id = ?").bind(numericId).run();
        }
      } else {
        await env.DB.prepare("DELETE FROM website_requests WHERE request_id = ?").bind(id).run();
      }
      return jsonResponse({ success: true, id });
    }
  }

  return null;
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // 301 Redirects for /careers and /Careers (matching firebase.json)
    if (
      pathname === "/careers" ||
      pathname.startsWith("/careers/") ||
      pathname === "/Careers" ||
      pathname.startsWith("/Careers/")
    ) {
      return Response.redirect(CAREERS_REDIRECT_URL, 301);
    }

    // Native Cloudflare storage endpoints (D1, R2, Durable Objects)
    if (pathname === "/api/cf" || pathname.startsWith("/api/cf/")) {
      return handleCloudflareApi(request, env, url);
    }

    // Unified Cloudflare D1 submission, newsletter & admin endpoints
    if (pathname.startsWith("/api/")) {
      const handled = await handleUnifiedApi(request, env, url);
      if (handled) return handled;
    }

    // Proxy remaining /api/* routes (e.g., /api/chat, /api/service-info) to Firebase Cloud Function
    if (pathname === "/api" || pathname.startsWith("/api/")) {
      const apiOrigin = (env.API_ORIGIN || DEFAULT_API_ORIGIN).replace(/\/+$/, "");
      const upstreamPath = pathname.replace(/^\/api/, "") || "/";
      const upstreamUrl = `${apiOrigin}${upstreamPath}${url.search}`;

      const headers = new Headers(request.headers);
      headers.delete("host");

      const init: RequestInit = {
        method: request.method,
        headers,
        redirect: "manual",
      };

      if (request.method !== "GET" && request.method !== "HEAD") {
        init.body = request.body;
      }

      return fetch(upstreamUrl, init);
    }

    return new Response("Not Found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;

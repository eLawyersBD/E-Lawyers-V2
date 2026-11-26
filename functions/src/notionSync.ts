/**
 * Notion API Sync Engine for E-Lawyers Website Client Requests.
 *
 * Uses the official Notion REST API (2022-06-28) via native fetch (Node 18+/20+).
 * - Creates a new Notion page inside the "Website Client Requests" database for every new request.
 * - Updates the existing Notion page properties and appends a timestamped Update History entry
 *   whenever new information arrives for an existing requestId.
 * - Dynamically renders any arbitrary `extraFields` so future website forms require zero schema changes.
 */

export interface WebsiteRequestUTM {
  source?: string | null;
  medium?: string | null;
  campaign?: string | null;
  term?: string | null;
  content?: string | null;
}

export interface WebsiteRequestPayload {
  requestId: string;
  requestType: string;
  name: string;
  email?: string;
  phone?: string;
  subject?: string;
  consultant?: string;
  meetingDateTime?: string;
  meetingLink?: string;
  message?: string;
  status?: string;
  priority?: string;
  sourcePage?: string;
  utm?: WebsiteRequestUTM;
  extraFields?: Record<string, unknown>;
  updateNote?: string;
  submittedAt?: string;
}

export interface NotionSyncResult {
  synced: boolean;
  skipped?: boolean;
  action?: "created" | "updated";
  notionPageId?: string;
  notionUrl?: string;
  error?: string;
}

const NOTION_API_BASE = "https://api.notion.com/v1";
const NOTION_VERSION = "2022-06-28";
const MAX_RICH_TEXT_LEN = 1900;

const ALLOWED_REQUEST_TYPES = new Set([
  "Contact Inquiry",
  "Consultation",
  "Meeting Request",
  "Trade License",
  "TIN Registration",
  "Academy Enrollment",
  "Direct Consultant Inquiry",
  "Career Application",
  "Other / Custom",
]);

const ALLOWED_STATUSES = new Set([
  "New",
  "In Review",
  "Scheduled",
  "Follow-Up Needed",
  "Completed",
  "Cancelled",
]);

const ALLOWED_PRIORITIES = new Set(["High", "Medium", "Low"]);

function getNotionConfig() {
  const apiKey = (process.env.NOTION_API_KEY || "").trim();
  const databaseId = (process.env.NOTION_DATABASE_ID || "").trim();
  return { apiKey, databaseId };
}

function getHeaders(apiKey: string): Record<string, string> {
  return {
    Authorization: `Bearer ${apiKey}`,
    "Notion-Version": NOTION_VERSION,
    "Content-Type": "application/json",
  };
}

function normalizeRequestType(raw?: string): string {
  const cleaned = (raw || "").trim();
  if (ALLOWED_REQUEST_TYPES.has(cleaned)) return cleaned;
  return "Other / Custom";
}

function normalizeStatus(raw?: string): string {
  const cleaned = (raw || "").trim();
  if (ALLOWED_STATUSES.has(cleaned)) return cleaned;
  return "New";
}

function normalizePriority(raw?: string): string {
  const cleaned = (raw || "").trim();
  if (ALLOWED_PRIORITIES.has(cleaned)) return cleaned;
  return "Medium";
}

function chunkText(text: string, maxLen = MAX_RICH_TEXT_LEN): string[] {
  const str = String(text || "").trim();
  if (!str) return [];
  const chunks: string[] = [];
  for (let i = 0; i < str.length; i += maxLen) {
    chunks.push(str.slice(i, i + maxLen));
  }
  return chunks;
}

function toRichText(text: string): Array<{ type: "text"; text: { content: string } }> {
  return chunkText(text).map((content) => ({
    type: "text",
    text: { content },
  }));
}

function tryParseIsoDate(input?: string): string | null {
  if (!input || !input.trim()) return null;
  const trimmed = input.trim();
  // Already ISO date (YYYY-MM-DD) or ISO datetime
  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    const parsed = new Date(trimmed);
    if (!Number.isNaN(parsed.getTime())) {
      return trimmed.includes("T") ? parsed.toISOString() : trimmed.slice(0, 10);
    }
  }
  const parsed = new Date(trimmed);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString();
  }
  return null;
}

function sanitizeUrl(raw?: string): string | null {
  if (!raw || !raw.trim()) return null;
  const trimmed = raw.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return null;
}

function formatUtmSummary(utm?: WebsiteRequestUTM): string {
  if (!utm) return "";
  const parts = [
    utm.source ? `source=${utm.source}` : "",
    utm.medium ? `medium=${utm.medium}` : "",
    utm.campaign ? `campaign=${utm.campaign}` : "",
    utm.term ? `term=${utm.term}` : "",
    utm.content ? `content=${utm.content}` : "",
  ].filter(Boolean);
  return parts.join(" | ");
}

function formatExtraValue(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function buildProperties(
  payload: WebsiteRequestPayload,
  isUpdate: boolean
): Record<string, any> {
  const nowIso = new Date().toISOString();
  const requestType = normalizeRequestType(payload.requestType);
  const titleSubject = payload.subject ? ` — ${payload.subject}` : "";
  const titleText = `[${payload.requestType || requestType}] ${payload.name || "Website Client"}${titleSubject}`.slice(
    0,
    200
  );

  const props: Record<string, any> = {
    "Last Updated": { date: { start: nowIso } },
  };

  if (!isUpdate) {
    props["Request Title"] = { title: toRichText(titleText) };
    props["Request ID"] = { rich_text: toRichText(payload.requestId) };
    props["Request Type"] = { select: { name: requestType } };
    props["Status"] = { status: { name: normalizeStatus(payload.status) } };
    props["Priority"] = { select: { name: normalizePriority(payload.priority) } };
    props["Submitted At"] = {
      date: { start: tryParseIsoDate(payload.submittedAt) || nowIso },
    };
  } else {
    if (payload.status) {
      props["Status"] = { status: { name: normalizeStatus(payload.status) } };
    }
    if (payload.priority) {
      props["Priority"] = { select: { name: normalizePriority(payload.priority) } };
    }
    if (payload.requestType) {
      props["Request Type"] = { select: { name: requestType } };
    }
  }

  if (payload.name) {
    props["Client Name"] = { rich_text: toRichText(payload.name) };
  }
  if (payload.email && payload.email.includes("@")) {
    props["Email"] = { email: payload.email.trim() };
  }
  if (payload.phone && payload.phone.trim()) {
    props["Phone / WhatsApp"] = { phone_number: payload.phone.trim() };
  }
  if (payload.subject && payload.subject.trim()) {
    props["Service / Subject"] = { rich_text: toRichText(payload.subject.trim()) };
  }
  if (payload.consultant && payload.consultant.trim()) {
    props["Assigned Consultant"] = { rich_text: toRichText(payload.consultant.trim()) };
  }

  const parsedMeetingDate = tryParseIsoDate(payload.meetingDateTime);
  if (parsedMeetingDate) {
    props["Meeting Date & Time"] = { date: { start: parsedMeetingDate } };
  }

  const validSourceUrl = sanitizeUrl(payload.sourcePage);
  if (validSourceUrl) {
    props["Source Page"] = { url: validSourceUrl };
  }

  const utmSummary = formatUtmSummary(payload.utm);
  if (utmSummary) {
    props["UTM Source / Campaign"] = { rich_text: toRichText(utmSummary) };
  }

  return props;
}

function bulletBlock(label: string, value: string): any {
  const safeVal = value.slice(0, MAX_RICH_TEXT_LEN);
  return {
    object: "block",
    type: "bulleted_list_item",
    bulleted_list_item: {
      rich_text: [
        { type: "text", text: { content: `${label}: ` }, annotations: { bold: true } },
        { type: "text", text: { content: safeVal } },
      ],
    },
  };
}

function heading2Block(text: string): any {
  return {
    object: "block",
    type: "heading_2",
    heading_2: {
      rich_text: [{ type: "text", text: { content: text } }],
    },
  };
}

function buildInitialPageBlocks(payload: WebsiteRequestPayload): any[] {
  const blocks: any[] = [];
  const summaryLines = [
    `Request Type: ${payload.requestType || "Contact Inquiry"}`,
    `Request ID: ${payload.requestId}`,
    `Client: ${payload.name || "N/A"}`,
    payload.phone ? `Phone: ${payload.phone}` : "",
    payload.email ? `Email: ${payload.email}` : "",
  ]
    .filter(Boolean)
    .join("  |  ");

  blocks.push({
    object: "block",
    type: "callout",
    callout: {
      icon: { type: "emoji", emoji: "📩" },
      color: "blue_background",
      rich_text: toRichText(summaryLines),
    },
  });

  blocks.push(heading2Block("Client & Request Details"));
  blocks.push(bulletBlock("Client Name", payload.name || "N/A"));
  if (payload.email) blocks.push(bulletBlock("Email", payload.email));
  if (payload.phone) blocks.push(bulletBlock("Phone / WhatsApp", payload.phone));
  if (payload.subject) blocks.push(bulletBlock("Service / Subject", payload.subject));
  if (payload.consultant) blocks.push(bulletBlock("Consultant", payload.consultant));
  if (payload.meetingDateTime) {
    blocks.push(bulletBlock("Meeting Date & Time", payload.meetingDateTime));
  }
  if (payload.meetingLink) {
    blocks.push(bulletBlock("Meeting Link / Room", payload.meetingLink));
  }
  if (payload.sourcePage) {
    blocks.push(bulletBlock("Source Page", payload.sourcePage));
  }
  const utmSummary = formatUtmSummary(payload.utm);
  if (utmSummary) {
    blocks.push(bulletBlock("UTM Attribution", utmSummary));
  }

  if (payload.message && payload.message.trim()) {
    blocks.push(heading2Block("Client Message / Notes"));
    for (const chunk of chunkText(payload.message)) {
      blocks.push({
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [{ type: "text", text: { content: chunk } }],
        },
      });
    }
  }

  // Render any extra / future custom form fields dynamically
  if (payload.extraFields && Object.keys(payload.extraFields).length > 0) {
    const entries = Object.entries(payload.extraFields)
      .map(([k, v]) => [k, formatExtraValue(v)] as const)
      .filter(([, v]) => v !== "");

    if (entries.length > 0) {
      blocks.push(heading2Block("Additional Form Fields"));
      for (const [key, value] of entries) {
        blocks.push(bulletBlock(key, value));
      }
    }
  }

  blocks.push(heading2Block("Update History"));
  blocks.push(
    bulletBlock(
      new Date().toISOString(),
      `Initial submission received from website (${payload.requestType || "Website Request"}).`
    )
  );

  // Notion allows max 100 children per request
  return blocks.slice(0, 100);
}

function buildUpdateBlocks(payload: WebsiteRequestPayload): any[] {
  const nowIso = new Date().toISOString();
  const blocks: any[] = [];

  const summaryParts: string[] = [];
  if (payload.updateNote) summaryParts.push(payload.updateNote);
  if (payload.status) summaryParts.push(`Status → ${payload.status}`);
  if (payload.meetingDateTime) summaryParts.push(`Meeting Time → ${payload.meetingDateTime}`);
  if (payload.consultant) summaryParts.push(`Consultant → ${payload.consultant}`);
  if (payload.message) summaryParts.push(`Message: ${payload.message}`);

  const headerLine =
    summaryParts.length > 0
      ? `Update (${nowIso}): ${summaryParts.join(" | ")}`
      : `Update (${nowIso}): New details received from website.`;

  blocks.push({
    object: "block",
    type: "callout",
    callout: {
      icon: { type: "emoji", emoji: "🔄" },
      color: "yellow_background",
      rich_text: toRichText(headerLine),
    },
  });

  if (payload.extraFields && Object.keys(payload.extraFields).length > 0) {
    for (const [key, rawVal] of Object.entries(payload.extraFields)) {
      const val = formatExtraValue(rawVal);
      if (val) blocks.push(bulletBlock(key, val));
    }
  }

  return blocks.slice(0, 50);
}

/**
 * Creates a brand-new Notion page in the Website Client Requests database.
 */
export async function createNotionRequestPage(
  payload: WebsiteRequestPayload
): Promise<NotionSyncResult> {
  const { apiKey, databaseId } = getNotionConfig();
  if (!apiKey || !databaseId) {
    console.warn(
      "[NotionSync] Skipped: NOTION_API_KEY or NOTION_DATABASE_ID is not configured."
    );
    return {
      synced: false,
      skipped: true,
      error: "NOTION_API_KEY or NOTION_DATABASE_ID not configured.",
    };
  }

  try {
    const body = {
      parent: { database_id: databaseId },
      properties: buildProperties(payload, false),
      children: buildInitialPageBlocks(payload),
    };

    const response = await fetch(`${NOTION_API_BASE}/pages`, {
      method: "POST",
      headers: getHeaders(apiKey),
      body: JSON.stringify(body),
    });

    const data: any = await response.json();
    if (!response.ok) {
      const msg = data?.message || `Notion API HTTP ${response.status}`;
      console.error("[NotionSync] Create page failed:", msg);
      return { synced: false, error: msg };
    }

    return {
      synced: true,
      action: "created",
      notionPageId: data.id,
      notionUrl: data.url,
    };
  } catch (err: any) {
    console.error("[NotionSync] Create page exception:", err?.message || err);
    return { synced: false, error: err?.message || "Unknown Notion create error" };
  }
}

/**
 * Updates an existing Notion page's properties and appends a timestamped update block.
 */
export async function updateNotionRequestPage(
  notionPageId: string,
  payload: WebsiteRequestPayload
): Promise<NotionSyncResult> {
  const { apiKey } = getNotionConfig();
  if (!apiKey) {
    return { synced: false, skipped: true, error: "NOTION_API_KEY not configured." };
  }

  try {
    // 1. Update page properties
    const patchRes = await fetch(`${NOTION_API_BASE}/pages/${notionPageId}`, {
      method: "PATCH",
      headers: getHeaders(apiKey),
      body: JSON.stringify({
        properties: buildProperties(payload, true),
      }),
    });

    const patchData: any = await patchRes.json();
    if (!patchRes.ok) {
      const msg = patchData?.message || `Notion API PATCH HTTP ${patchRes.status}`;
      console.error("[NotionSync] Update page failed:", msg);
      return { synced: false, error: msg };
    }

    // 2. Append update log blocks to page body
    const children = buildUpdateBlocks(payload);
    if (children.length > 0) {
      const appendRes = await fetch(
        `${NOTION_API_BASE}/blocks/${notionPageId}/children`,
        {
          method: "PATCH",
          headers: getHeaders(apiKey),
          body: JSON.stringify({ children }),
        }
      );
      if (!appendRes.ok) {
        const appendErr: any = await appendRes.json().catch(() => ({}));
        console.warn(
          "[NotionSync] Page properties updated, but block append failed:",
          appendErr?.message || appendRes.status
        );
      }
    }

    return {
      synced: true,
      action: "updated",
      notionPageId: patchData.id || notionPageId,
      notionUrl: patchData.url,
    };
  } catch (err: any) {
    console.error("[NotionSync] Update page exception:", err?.message || err);
    return { synced: false, error: err?.message || "Unknown Notion update error" };
  }
}

/**
 * Convenience helper: creates a new Notion page or updates an existing one if notionPageId is provided.
 */
export async function syncWebsiteRequestToNotion(
  payload: WebsiteRequestPayload,
  existingNotionPageId?: string | null
): Promise<NotionSyncResult> {
  if (existingNotionPageId) {
    return updateNotionRequestPage(existingNotionPageId, payload);
  }
  return createNotionRequestPage(payload);
}

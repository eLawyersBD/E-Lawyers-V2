import { getStoredUTMs } from './utm';

export type WebsiteRequestType =
  | 'Contact Inquiry'
  | 'Consultation'
  | 'Meeting Request'
  | 'Trade License'
  | 'TIN Registration'
  | 'Academy Enrollment'
  | 'Direct Consultant Inquiry'
  | 'Career Application'
  | 'Other / Custom';

export interface WebsiteRequestInput {
  requestId?: string;
  requestType: WebsiteRequestType | string;
  name: string;
  email?: string;
  phone?: string;
  subject?: string;
  consultant?: string;
  meetingDateTime?: string;
  meetingLink?: string;
  message?: string;
  status?: 'New' | 'In Review' | 'Scheduled' | 'Follow-Up Needed' | 'Completed' | 'Cancelled';
  priority?: 'High' | 'Medium' | 'Low';
  sourcePage?: string;
  extraFields?: Record<string, unknown>;
  updateNote?: string;
}

export interface WebsiteRequestResponse {
  success: boolean;
  requestId?: string;
  notionSynced?: boolean;
  notionPageId?: string;
  notionUrl?: string;
  error?: string;
}

/**
 * Masks sensitive identifiers like NID numbers so only the last 4 digits are visible.
 */
export function maskSensitiveId(raw?: string): string {
  const cleaned = (raw || '').trim();
  if (!cleaned) return '';
  if (cleaned.length <= 4) return '****';
  return `${'*'.repeat(Math.max(4, cleaned.length - 4))}${cleaned.slice(-4)}`;
}

/**
 * Submits any current or future website client request to the unified intake API,
 * which persists to Firestore and automatically creates (or updates) a Notion page.
 */
export async function submitWebsiteRequest(
  input: WebsiteRequestInput
): Promise<WebsiteRequestResponse> {
  try {
    const utm = getStoredUTMs();
    const sourcePage =
      input.sourcePage ||
      (typeof window !== 'undefined' ? window.location.href : 'https://elawyersbd.com');

    const response = await fetch('/api/requests/intake', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...input,
        sourcePage,
        utm: {
          source: utm.utm_source || null,
          medium: utm.utm_medium || null,
          campaign: utm.utm_campaign || null,
          term: utm.utm_term || null,
          content: utm.utm_content || null,
        },
      }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return {
        success: false,
        error: data.error || `Request intake failed (HTTP ${response.status})`,
      };
    }

    return {
      success: true,
      requestId: data.requestId,
      notionSynced: data.notionSynced,
      notionPageId: data.notionPageId,
      notionUrl: data.notionUrl,
    };
  } catch (err: any) {
    console.warn('[WebsiteRequestIntake] Submission warning:', err?.message || err);
    return {
      success: false,
      error: err?.message || 'Network error submitting request',
    };
  }
}

/**
 * Sends an update for an existing requestId (e.g., appointment reschedule, cancellation,
 * follow-up document, or status change) so the matching Notion page is updated in place.
 */
export async function updateWebsiteRequest(
  requestId: string,
  updates: Partial<WebsiteRequestInput>
): Promise<WebsiteRequestResponse> {
  try {
    const response = await fetch(`/api/requests/${encodeURIComponent(requestId)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return {
        success: false,
        error: data.error || `Request update failed (HTTP ${response.status})`,
      };
    }

    return {
      success: true,
      requestId: data.requestId || requestId,
      notionSynced: data.notionSynced,
      notionPageId: data.notionPageId,
      notionUrl: data.notionUrl,
    };
  } catch (err: any) {
    console.warn('[WebsiteRequestIntake] Update warning:', err?.message || err);
    return {
      success: false,
      error: err?.message || 'Network error updating request',
    };
  }
}

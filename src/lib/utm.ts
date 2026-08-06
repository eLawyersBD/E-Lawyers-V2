export interface UTMParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
}

const STORAGE_KEY = 'elawyers_utm_params';

/**
 * Parses current URL query parameters for UTM values.
 * If UTM keys exist, caches them in sessionStorage so attribution is persisted
 * across internal route navigation.
 */
export function captureAndStoreUTMs(): UTMParams {
  if (typeof window === 'undefined') return {};

  try {
    const searchParams = new URLSearchParams(window.location.search);
    const utmKeys: (keyof UTMParams)[] = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_term',
      'utm_content',
    ];

    const currentUTMs: UTMParams = {};
    let hasUTMs = false;

    utmKeys.forEach((key) => {
      const value = searchParams.get(key);
      if (value) {
        currentUTMs[key] = value;
        hasUTMs = true;
      }
    });

    if (hasUTMs) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(currentUTMs));
      return currentUTMs;
    }
  } catch (err) {
    console.error('Failed to parse or store UTM parameters:', err);
  }

  return getStoredUTMs();
}

/**
 * Retrieves the cached UTM parameters from sessionStorage.
 */
export function getStoredUTMs(): UTMParams {
  if (typeof window === 'undefined') return {};

  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as UTMParams;
    }
  } catch (err) {
    console.error('Failed to retrieve UTM parameters:', err);
  }

  return {};
}

/**
 * Clears stored UTM parameters (e.g. after successful submission).
 */
export function clearStoredUTMs(): void {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to clear UTM parameters:', err);
  }
}

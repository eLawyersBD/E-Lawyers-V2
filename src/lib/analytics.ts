/**
 * E-Lawyers Analytics & Conversion Tracking Library
 * Provides robust client-side event tracking, Meta Pixel & Conversion API (CAPI) compatibility,
 * and structured Google Tag Manager (GTM) dataLayer pushes.
 */

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    clarity?: (...args: any[]) => void;
    fbq?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

// Ensure dataLayer array is initialized
window.dataLayer = window.dataLayer || [];

// ===== HELPER: GENERATE UNIQUE EVENT ID (CAPI Deduplication) =====
export function generateEventID(prefix: string): string {
  const timestamp = Date.now();
  const rand = Math.random().toString(36).substring(2, 9);
  return `${prefix}_${timestamp}_${rand}`;
}

// ===== HELPER: EXTRACT COOKIES (_fbp / _fbc) =====
export function getFacebookIdentifiers() {
  const getCookie = (name: string): string => {
    if (typeof document === 'undefined') return '';
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift() || '';
    return '';
  };

  return {
    fbp: getCookie('_fbp') || null,
    fbc: getCookie('_fbc') || null,
  };
}

// ===== HELPER: HASH USER DATA (SHA-256 for Advanced Matching) =====
export async function sha256Hash(text: string): Promise<string> {
  const cleanText = text.trim().toLowerCase();
  const msgBuffer = new TextEncoder().encode(cleanText);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// ===== HELPER: PUSH TO GTM DATALAYER =====
export function pushToDataLayer(event: string, params: Record<string, any> = {}) {
  const ids = getFacebookIdentifiers();
  window.dataLayer?.push({
    event,
    timestamp: new Date().toISOString(),
    fbp: ids.fbp,
    fbc: ids.fbc,
    user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : null,
    ...params
  });
}

// ===== HELPER: GA MEASUREMENT ID =====
export function getGaMeasurementId(): string {
  const envId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  return (envId && envId.trim() !== '') ? envId.trim() : 'GTM-P82SK5LS';
}

// ===== PAGE VIEW =====
export function trackPageView(path: string, title?: string) {
  const currentTitle = title || document.title;
  const eventId = generateEventID('pv');
  const gaId = getGaMeasurementId();

  // 1. Google Analytics (Sends a single page_view event per SPA route change)
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_title: currentTitle,
      page_location: window.location.href,
      send_to: gaId
    });
  }

  // 2. Meta Pixel
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'PageView', {}, { eventID: eventId });
  }

  // 3. GTM DataLayer
  let pageType = 'general';
  if (path === '/') pageType = 'home';
  else if (path.startsWith('/services')) pageType = 'services';
  else if (path.startsWith('/blog')) pageType = 'blog';
  else if (path.startsWith('/tools')) pageType = 'tools';
  else if (path.startsWith('/appointment')) pageType = 'appointment';

  pushToDataLayer('page_view', {
    page_path: path,
    page_title: currentTitle,
    page_type: pageType,
    event_id: eventId
  });
}

// ===== SERVICE DETAIL VIEW =====
export function trackServiceView(serviceName: string, category: string) {
  const eventId = generateEventID('sv');

  // Meta Pixel Standard ViewContent
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'ViewContent', {
      content_name: serviceName,
      content_category: category
    }, { eventID: eventId });

    // Custom event
    window.fbq('trackCustom', 'Practice_Area_View', {
      service_name: serviceName,
      category: category
    });
  }

  // GTM DataLayer
  pushToDataLayer('service_view', {
    service_name: serviceName,
    category: category,
    event_id: eventId
  });
}

// ===== LEAD CONVERSION =====
export function trackConversion(type: 'contact_form' | 'whatsapp' | 'phone_click' | 'consultation_booked' | 'tool_used', userData?: { email?: string; phone?: string; name?: string }) {
  const eventId = generateEventID('lead');
  const gaId = getGaMeasurementId();

  // Hash user data if available for Meta Advanced Matching / GTM CAPI Setup
  const processUserData = async () => {
    const payload: Record<string, any> = {};
    if (userData?.email) payload.em = await sha256Hash(userData.email);
    if (userData?.phone) payload.ph = await sha256Hash(userData.phone);
    if (userData?.name) payload.fn = await sha256Hash(userData.name.split(' ')[0]);
    return payload;
  };

  processUserData().then((hashedData) => {
    // 1. Google Analytics
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        send_to: gaId,
        event_category: 'Lead',
        event_label: type,
        event_id: eventId
      });
    }

    // 2. Meta Pixel
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', {
        content_name: type,
        ...hashedData
      }, { eventID: eventId });
    }

    // 3. GTM DataLayer
    pushToDataLayer('form_submit_success', {
      lead_type: type,
      event_id: eventId,
      user_data: hashedData
    });
  });
}

// ===== APPOINTMENT CONVERSIONS =====
export function trackAppointmentEvent(state: 'booking_start' | 'booking_success', details?: Record<string, any>) {
  const eventId = generateEventID('apt');

  if (state === 'booking_start') {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'CompleteRegistration', {
        content_name: 'Appointment Calendar Click'
      }, { eventID: eventId });
      window.fbq('trackCustom', 'Book_Appointment');
    }
    pushToDataLayer('booking_start', { event_id: eventId, ...details });
  } else if (state === 'booking_success') {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Schedule', {
        content_name: details?.serviceName || 'Consultation Booking',
        value: details?.price || 0,
        currency: 'BDT'
      }, { eventID: eventId });
      window.fbq('trackCustom', 'Appointment_Submitted', details);
    }
    pushToDataLayer('booking_success', { event_id: eventId, ...details });
  }
}

// ===== GENERAL CUSTOM EVENTS =====
export function trackEvent(category: string, action: string, label?: string, value?: number) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value,
    });
  }
  if (typeof window.fbq === 'function') {
    window.fbq('trackCustom', action, {
      event_category: category,
      event_label: label,
      value,
    });
  }
}

// ===== TIME ON PAGE ENGAGEMENT =====
export function trackTimeSpent(seconds: number) {
  if (typeof window.fbq === 'function') {
    window.fbq('trackCustom', `Time_Spent_${seconds}s`, {
      seconds
    });
  }
  pushToDataLayer('time_on_page', { seconds });
}

// ===== SCROLL DEPTH TRACKING =====
export function initScrollDepthTracking() {
  const depths = [25, 50, 75, 90];
  const fired = new Set<number>();

  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return;
    const scrollPercent = Math.round((scrollTop / docHeight) * 100);

    depths.forEach((depth) => {
      if (scrollPercent >= depth && !fired.has(depth)) {
        fired.add(depth);
        if (typeof window.fbq === 'function') {
          window.fbq('trackCustom', `Scroll_${depth}`, { percent: depth });
        }
        pushToDataLayer('scroll_depth', { percent: depth });
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  return () => window.removeEventListener('scroll', onScroll);
}

// ===== GLOBAL EVENT LISTENERS & LINK DELEGATION =====
export function initGlobalTracking() {
  if (typeof window === 'undefined') return;

  // Initialize Scroll Depth
  const cleanupScroll = initScrollDepthTracking();

  // Time Engagement Scheduling
  const timers = [
    setTimeout(() => trackTimeSpent(30), 30000),
    setTimeout(() => trackTimeSpent(60), 60000),
    setTimeout(() => trackTimeSpent(120), 120000),
    setTimeout(() => trackTimeSpent(180), 180000),
  ];

  // CTA & Outreach Click Listener
  const handleClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const anchor = target.closest('a');
    const button = target.closest('button');

    // 1. WhatsApp Outreach
    if (anchor && (anchor.href.includes('wa.me') || anchor.href.includes('whatsapp.com'))) {
      const eventId = generateEventID('outreach');
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Contact', { content_name: 'WhatsApp Click' }, { eventID: eventId });
        window.fbq('trackCustom', 'WhatsApp_Click');
      }
      pushToDataLayer('outbound_click', { click_type: 'whatsapp', button_name: anchor.innerText || 'WhatsApp Toggle', target_url: anchor.href, event_id: eventId });
    }

    // 2. Phone / Call Click
    else if (anchor && anchor.href.startsWith('tel:')) {
      const eventId = generateEventID('outreach');
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Contact', { content_name: 'Phone Click' }, { eventID: eventId });
        window.fbq('trackCustom', 'Phone_Click');
      }
      pushToDataLayer('outbound_click', { click_type: 'phone', button_name: anchor.innerText || 'Phone Icon', target_url: anchor.href, event_id: eventId });
    }

    // 3. Messenger Click
    else if (anchor && anchor.href.includes('m.me')) {
      const eventId = generateEventID('outreach');
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Contact', { content_name: 'Messenger Click' }, { eventID: eventId });
        window.fbq('trackCustom', 'Messenger_Click');
      }
      pushToDataLayer('outbound_click', { click_type: 'messenger', button_name: anchor.innerText || 'Messenger Widget', target_url: anchor.href, event_id: eventId });
    }

    // 4. Email Click
    else if (anchor && anchor.href.startsWith('mailto:')) {
      const eventId = generateEventID('outreach');
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Contact', { content_name: 'Email Click' }, { eventID: eventId });
        window.fbq('trackCustom', 'Email_Click');
      }
      pushToDataLayer('outbound_click', { click_type: 'email', button_name: anchor.innerText || anchor.href, target_url: anchor.href, event_id: eventId });
    }

    // 5. PDF / File Downloads
    else if (anchor && anchor.href.match(/\.(pdf|doc|docx|xls|xlsx|zip)$/i)) {
      const fileName = anchor.href.split('/').pop() || 'Legal Guide / Form';
      if (typeof window.fbq === 'function') {
        window.fbq('trackCustom', 'Download_Legal_Guide', { file_name: fileName, url: anchor.href });
      }
      pushToDataLayer('file_download', { file_name: fileName, target_url: anchor.href });
    }

    // 6. Generic CTA Clicks
    else if (anchor || button) {
      const elem = anchor || button;
      const text = elem?.innerText?.trim() || '';
      const ctaTexts = [
        'contact us', 'book consultation', 'free consultation', 'call now', 'whatsapp now',
        'messenger', 'email us', 'apply now', 'request callback', 'get legal advice',
        'download guide', 'download checklist', 'talk to a lawyer', 'hire a lawyer', 'request proposal'
      ];

      if (ctaTexts.some(cta => text.toLowerCase().includes(cta))) {
        if (typeof window.fbq === 'function') {
          window.fbq('trackCustom', 'CTA_Click', { text });
        }
        pushToDataLayer('cta_click', { button_name: text });
      }
    }
  };

  // Forms Tracking (Starts and Validation Errors)
  const handleFormSubmit = (e: SubmitEvent) => {
    const form = e.target as HTMLFormElement;
    const formName = form.id || form.name || 'General Inquiry Form';
    pushToDataLayer('form_state', { form_name: formName, state: 'submitted' });
  };

  const handleFormFocus = (e: FocusEvent) => {
    const input = e.target as HTMLInputElement | HTMLTextAreaElement;
    const form = input.form;
    if (form) {
      const formName = form.id || form.name || 'General Inquiry Form';
      const hasStartedAttr = form.getAttribute('data-tracking-started');
      if (!hasStartedAttr) {
        form.setAttribute('data-tracking-started', 'true');
        pushToDataLayer('form_state', { form_name: formName, state: 'started' });
      }
    }
  };

  // Copy Action Detection
  const handleCopy = () => {
    const selection = window.getSelection()?.toString() || '';
    // If user copies a phone number (digits and spaces) or email
    const emailRegex = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i;
    const phoneRegex = /(\+?88)?01[3-9]\d{8}/;

    if (emailRegex.test(selection)) {
      if (typeof window.fbq === 'function') window.fbq('trackCustom', 'Outbound_Copy', { type: 'email' });
      pushToDataLayer('text_copy', { copied_type: 'email' });
    } else if (phoneRegex.test(selection.replace(/[\s-()]/g, ''))) {
      if (typeof window.fbq === 'function') window.fbq('trackCustom', 'Outbound_Copy', { type: 'phone' });
      pushToDataLayer('text_copy', { copied_type: 'phone' });
    }
  };

  window.addEventListener('click', handleClick);
  window.addEventListener('submit', handleFormSubmit);
  window.addEventListener('focusin', handleFormFocus);
  window.addEventListener('copy', handleCopy);

  // Return Cleanup Function
  return () => {
    cleanupScroll();
    timers.forEach(clearTimeout);
    window.removeEventListener('click', handleClick);
    window.removeEventListener('submit', handleFormSubmit);
    window.removeEventListener('focusin', handleFormFocus);
    window.removeEventListener('copy', handleCopy);
  };
}

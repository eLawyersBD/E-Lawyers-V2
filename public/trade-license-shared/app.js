/* ============================================================
   E-LAWYERS TRADE LICENSE PAGES — INTERACTIVE JS v4
   Meta Pixel + Google Analytics Full Event Tracking
   ============================================================ */

(function () {
  'use strict';

  /* ============================================================
     TRACKING HELPERS
     ============================================================ */

  // Page metadata extracted from document title / pathname
  const PAGE_NAME = document.title.split('|')[0].trim() || document.location.pathname;
  const PAGE_PATH = window.location.pathname;
  const SERVICE_MAP = {
    'trade-license-registration':    { name: 'Trade License Registration',    category: 'Business Registration', value: 3000 },
    'trade-license-renewal':         { name: 'Trade License Renewal',         category: 'License Renewal',       value: 2000 },
    'trade-license-category-change': { name: 'Trade License Category Change', category: 'License Amendment',     value: 3000 },
    'trade-license-name-change':     { name: 'Trade License Name Change',     category: 'License Amendment',     value: 3000 },
    'trade-license-cancellation':    { name: 'Trade License Cancellation',    category: 'License Closure',       value: 3000 },
    'trade-license-proprietorship':  { name: 'Proprietorship Trade License',  category: 'Business Registration', value: 3000 },
    'trade-license-partnership':     { name: 'Partnership Trade License',     category: 'Business Registration', value: 3000 },
    'trade-license-private-limited': { name: 'Private Limited Trade License', category: 'Business Registration', value: 4000 },
    'trade-license-correction':      { name: 'Trade License Correction',      category: 'License Amendment',     value: 3000 },
  };
  const slug = PAGE_PATH.replace(/\//g, '').replace(/\?.*/, '');
  const SERVICE = SERVICE_MAP[slug] || { name: PAGE_NAME, category: 'Legal Service', value: 3000 };

  /** Fire a Meta Pixel standard event */
  function fbEvent(event, params) {
    try { if (typeof fbq === 'function') fbq('track', event, params || {}); } catch (e) {}
  }

  /** Fire a Meta Pixel custom event */
  function fbCustom(event, params) {
    try { if (typeof fbq === 'function') fbq('trackCustom', event, params || {}); } catch (e) {}
  }

  /** Fire a Google Analytics 4 event */
  function gaEvent(name, params) {
    try { if (typeof gtag === 'function') gtag('event', name, params || {}); } catch (e) {}
  }

  /** Fire both GA4 and Meta for a lead action */
  function fireLeadEvent(source) {
    const params = {
      content_name: SERVICE.name,
      content_category: SERVICE.category,
      value: SERVICE.value,
      currency: 'BDT',
      source: source,
    };
    fbEvent('Lead', params);
    gaEvent('generate_lead', {
      currency: 'BDT',
      value: SERVICE.value,
      lead_source: source,
      service_name: SERVICE.name,
    });
    gaEvent('conversion', { send_to: 'G-XXXXXXXXXX/lead', value: SERVICE.value, currency: 'BDT' });
  }

  /** Fire contact event (phone / WhatsApp click) */
  function fireContactEvent(method) {
    fbEvent('Contact', { content_name: SERVICE.name, method });
    gaEvent('contact', { method, service_name: SERVICE.name });
    fbCustom('WhatsAppClick', { method, service: SERVICE.name });
  }

  /* ============================================================
     1. ViewContent — fires on page load
     ============================================================ */
  function trackViewContent() {
    fbEvent('ViewContent', {
      content_name: SERVICE.name,
      content_category: SERVICE.category,
      content_type: 'legal_service',
      value: SERVICE.value,
      currency: 'BDT',
    });
    gaEvent('view_item', {
      currency: 'BDT',
      value: SERVICE.value,
      items: [{ item_name: SERVICE.name, item_category: SERVICE.category, price: SERVICE.value }],
    });
  }

  /* ============================================================
     2. Scroll Depth Tracking — 25%, 50%, 75%, 90%
     ============================================================ */
  function initScrollDepth() {
    const milestones = [25, 50, 75, 90];
    const fired = new Set();
    const handler = () => {
      const pct = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
      milestones.forEach(m => {
        if (pct >= m && !fired.has(m)) {
          fired.add(m);
          gaEvent('scroll', { percent_scrolled: m, page: PAGE_PATH });
          fbCustom('ScrollDepth', { percent: m, page: PAGE_PATH, service: SERVICE.name });
          if (m === 90) {
            // High-intent signal — user read the whole page
            fbCustom('HighIntentScroll', { service: SERVICE.name, value: SERVICE.value });
          }
        }
      });
    };
    window.addEventListener('scroll', handler, { passive: true });
  }

  /* ============================================================
     3. Time-on-Page Triggers — 30s, 60s, 120s
     ============================================================ */
  function initTimeOnPage() {
    const milestones = [
      { seconds: 30,  label: '30s' },
      { seconds: 60,  label: '60s' },
      { seconds: 120, label: '2min' },
    ];
    milestones.forEach(({ seconds, label }) => {
      setTimeout(() => {
        gaEvent('time_on_page', { duration: label, page: PAGE_PATH, service: SERVICE.name });
        fbCustom('TimeOnPage', { duration: label, service: SERVICE.name });
        if (seconds === 60) {
          // 60s = high-intent engagement signal
          fbCustom('EngagedVisit', { service: SERVICE.name, duration: '60s' });
        }
      }, seconds * 1000);
    });
  }

  /* ============================================================
     4. CTA Click Tracking
     ============================================================ */
  function initCTATracking() {
    // WhatsApp Bubble (injected later — use delegation)
    document.addEventListener('click', (e) => {
      const el = e.target.closest('a, button');
      if (!el) return;
      const href = el.href || '';
      const cls = el.className || '';

      // WhatsApp links
      if (href.includes('wa.me') || cls.includes('btn-whatsapp') || cls.includes('whatsapp-float')) {
        fireContactEvent('WhatsApp');
        gaEvent('click', { element: 'whatsapp_cta', service: SERVICE.name });
      }

      // Phone links
      if (href.startsWith('tel:')) {
        fireContactEvent('Phone');
        gaEvent('click', { element: 'phone_cta', phone: href.replace('tel:', ''), service: SERVICE.name });
      }

      // Free Consult / form scroll CTA
      if (href.includes('#sidebar-lead-form') || (el.textContent || '').toLowerCase().includes('consult')) {
        fbCustom('ConsultationIntent', { service: SERVICE.name });
        gaEvent('click', { element: 'free_consult_cta', service: SERVICE.name });
      }

      // Related service card clicks
      if (cls.includes('related-card')) {
        const title = el.querySelector('.related-title')?.textContent || 'Unknown';
        gaEvent('click', { element: 'related_service', target_service: title, from_service: SERVICE.name });
        fbCustom('RelatedServiceClick', { from: SERVICE.name, to: title });
      }

      // FAQ interactions
      if (cls.includes('faq-header') || el.closest('.faq-header')) {
        const q = el.closest('.faq-item')?.querySelector('.faq-question')?.textContent || '';
        gaEvent('click', { element: 'faq_question', question: q.substring(0, 60) });
      }
    });
  }

  /* ============================================================
     5. Form Engagement Tracking (InitiateCheckout on first focus)
     ============================================================ */
  function initFormEngagementTracking() {
    const form = document.getElementById('sidebar-lead-form');
    if (!form) return;
    let initiated = false;
    form.addEventListener('focusin', () => {
      if (initiated) return;
      initiated = true;
      fbEvent('InitiateCheckout', {
        content_name: SERVICE.name,
        content_category: SERVICE.category,
        value: SERVICE.value,
        currency: 'BDT',
        num_items: 1,
      });
      gaEvent('begin_checkout', {
        currency: 'BDT',
        value: SERVICE.value,
        items: [{ item_name: SERVICE.name, price: SERVICE.value }],
      });
    });
  }

  /* ============================================================
     FLOATING WHATSAPP BUBBLE
     ============================================================ */
  function injectWhatsApp() {
    if (document.querySelector('.whatsapp-float')) return;
    const a = document.createElement('a');
    const msg = encodeURIComponent(`Hello, I am interested in: ${SERVICE.name}. Please guide me.`);
    a.href = `https://wa.me/8801313583838?text=${msg}`;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'whatsapp-float';
    a.setAttribute('aria-label', 'Chat on WhatsApp');
    a.innerHTML = '<i class="fa-brands fa-whatsapp"></i>';
    document.body.appendChild(a);
  }

  /* ============================================================
     HEADER SCROLL EFFECT
     ============================================================ */
  function initHeaderScroll() {
    const header = document.querySelector('header');
    if (!header) return;
    const handler = () => header.classList.toggle('scrolled', window.scrollY > 30);
    window.addEventListener('scroll', handler, { passive: true });
    handler();
  }

  /* ============================================================
     MOBILE NAV DRAWER
     ============================================================ */
  function initMobileNav() {
    const btn = document.querySelector('.mobile-menu-btn');
    if (!btn) return;
    const drawer = document.createElement('div');
    drawer.className = 'nav-drawer';
    drawer.innerHTML = `
      <button class="drawer-close" aria-label="Close menu"><i class="fa-solid fa-xmark"></i></button>
      <a href="/">Home</a>
      <a href="/services">Services</a>
      <a href="/academy">Academy</a>
      <a href="/team">Our Team</a>
      <a href="/about-us">About Us</a>
      <a href="tel:+8801313583838" style="color:#25D366;margin-top:8px;"><i class="fa-solid fa-phone"></i> +880 1313-583838</a>
    `;
    document.body.appendChild(drawer);
    const open = () => { drawer.classList.add('open'); gaEvent('click', { element: 'mobile_menu_open' }); };
    const close = () => drawer.classList.remove('open');
    btn.addEventListener('click', open);
    drawer.querySelector('.drawer-close').addEventListener('click', close);
    drawer.addEventListener('click', (e) => { if (e.target === drawer) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  /* ============================================================
     FAQ ACCORDION
     ============================================================ */
  function initFAQ() {
    document.querySelectorAll('.faq-header').forEach(header => {
      header.addEventListener('click', () => {
        const item = header.closest('.faq-item');
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    });
    const first = document.querySelector('.faq-item');
    if (first) first.classList.add('open');
  }

  /* ============================================================
     SCROLL ANIMATIONS
     ============================================================ */
  function initScrollAnimations() {
    const cards = document.querySelectorAll('.card-premium, .related-card, .timeline-step, .checklist-item');
    cards.forEach(el => el.classList.add('animate-in'));
    if (!('IntersectionObserver' in window)) {
      cards.forEach(el => el.classList.add('visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    cards.forEach(el => observer.observe(el));
  }

  /* ============================================================
     LEAD FORM — VALIDATION, SUBMIT & TRACKING
     ============================================================ */
  function initLeadForm() {
    const form = document.getElementById('sidebar-lead-form');
    if (!form) return;

    const rules = {
      'f-name':  { test: v => v.trim().length >= 2,                          msg: 'Please enter your full name.' },
      'f-phone': { test: v => /^[+\d\s\-()]{7,}$/.test(v.trim()),           msg: 'Please enter a valid phone number.' },
      'f-email': { test: v => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: 'Please enter a valid email address.' }
    };

    function validate(id, value) {
      const rule = rules[id];
      if (!rule) return true;
      const input = document.getElementById(id);
      if (!input) return true;
      let errEl = input.parentNode.querySelector('.form-error-msg');
      if (!errEl) {
        errEl = document.createElement('span');
        errEl.className = 'form-error-msg';
        errEl.textContent = rule.msg;
        input.parentNode.appendChild(errEl);
      }
      const ok = rule.test(value);
      input.classList.toggle('error', !ok);
      input.classList.toggle('success', ok && value.trim().length > 0);
      errEl.classList.toggle('show', !ok);
      return ok;
    }

    Object.keys(rules).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('blur', () => validate(id, el.value));
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let valid = true;
      ['f-name', 'f-phone'].forEach(id => {
        const el = document.getElementById(id);
        if (el && !validate(id, el.value)) valid = false;
      });
      const emailEl = document.getElementById('f-email');
      if (emailEl && emailEl.value && !validate('f-email', emailEl.value)) valid = false;
      if (!valid) return;

      const submitBtn = form.querySelector('button[type="submit"]');
      const origText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;

      const data = {
        name:      document.getElementById('f-name')?.value?.trim(),
        phone:     document.getElementById('f-phone')?.value?.trim(),
        email:     document.getElementById('f-email')?.value?.trim(),
        company:   document.getElementById('f-company')?.value?.trim(),
        message:   document.getElementById('f-message')?.value?.trim(),
        page:      PAGE_PATH,
        service:   SERVICE.name,
        source:    'Trade License Landing Page — Sidebar Form',
        timestamp: new Date().toISOString(),
      };

      try {
        const res = await fetch('/api/contact-submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        if (res.ok) {
          showSuccess(form, false);
          fireLeadEvent('sidebar_form');
          fbCustom('FormSubmit', { service: SERVICE.name, has_email: !!data.email });
        } else {
          throw new Error('API');
        }
      } catch {
        // Fallback: route to WhatsApp with pre-filled message
        const waMsg = encodeURIComponent(
          `Hello E-Lawyers,\n\nI need assistance with: ${SERVICE.name}\n\nName: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email || 'N/A'}\nDetails: ${data.company || data.message || 'Please contact me.'}`
        );
        window.open(`https://wa.me/8801313583838?text=${waMsg}`, '_blank');
        showSuccess(form, true);
        fireLeadEvent('sidebar_form_whatsapp_fallback');
        fireContactEvent('WhatsApp_FormFallback');
      } finally {
        submitBtn.innerHTML = origText;
        submitBtn.disabled = false;
      }
    });
  }

  function showSuccess(form, fallback = false) {
    let msg = form.querySelector('.form-success-msg');
    if (!msg) {
      msg = document.createElement('div');
      msg.className = 'form-success-msg';
      form.appendChild(msg);
    }
    msg.innerHTML = fallback
      ? '<i class="fa-brands fa-whatsapp" style="color:#25D366;font-size:1.1rem"></i>&nbsp;Opening WhatsApp. We\'ll reply within minutes!'
      : '<i class="fa-solid fa-circle-check" style="color:var(--color-secondary);font-size:1.1rem"></i>&nbsp;Request submitted! We\'ll call you within 30 minutes.';
    msg.style.cssText = 'display:flex;align-items:center;gap:8px;justify-content:center;padding:16px;';
    form.querySelectorAll('.form-group, button[type="submit"], .urgency-banner').forEach(el => el.style.display = 'none');
  }

  /* ============================================================
     LANGUAGE TOGGLE
     ============================================================ */
  function initLangToggle() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        gaEvent('click', { element: 'language_toggle', language: btn.textContent.trim() });
      });
    });
  }

  /* ============================================================
     SMOOTH ANCHOR SCROLL
     ============================================================ */
  function initAnchorScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e) => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
          e.preventDefault();
          window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 100, behavior: 'smooth' });
        }
      });
    });
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    // Fire ViewContent on load (after a tiny delay so pixel is ready)
    setTimeout(trackViewContent, 500);

    injectWhatsApp();
    initHeaderScroll();
    initMobileNav();
    initFAQ();
    initScrollAnimations();
    initLeadForm();
    initFormEngagementTracking();
    initCTATracking();
    initScrollDepth();
    initTimeOnPage();
    initLangToggle();
    initAnchorScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

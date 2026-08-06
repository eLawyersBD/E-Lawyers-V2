document.addEventListener('DOMContentLoaded', () => {
  // === 1. CAPTURE & CACHE UTM PARAMETERS ===
  const STORAGE_KEY = 'elawyers_utm_params';
  
  function captureUTMs() {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
      const currentUTMs = {};
      let hasUTMs = false;

      utmKeys.forEach(key => {
        const value = searchParams.get(key);
        if (value) {
          currentUTMs[key] = value;
          hasUTMs = true;
        }
      });

      if (hasUTMs) {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(currentUTMs));
      }
    } catch (err) {
      console.error('Error capturing UTM parameters:', err);
    }
  }

  function getStoredUTMs() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (err) {
      console.error('Error retrieving UTM parameters:', err);
      return {};
    }
  }

  captureUTMs();

  // === 2. INTERACTIVE TABS CONTROLLER ===
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetPaneId = button.getAttribute('data-tab');

      // Deactivate all buttons
      tabButtons.forEach(btn => btn.classList.remove('active'));
      // Hide all panes
      tabPanes.forEach(pane => pane.classList.remove('active'));

      // Activate clicked button and matching pane
      button.classList.add('active');
      const targetPane = document.getElementById(targetPaneId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });

  // === 3. FAQ ACCORDION CONTROLLER ===
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    const content = item.querySelector('.faq-content');

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other FAQs
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-content').style.maxHeight = null;
      });

      // Toggle current FAQ
      if (!isActive) {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // === 4. SIDEBAR FORM SUBMISSION ===
  const formElement = document.getElementById('sidebar-lead-form');
  if (formElement) {
    formElement.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = formElement.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.innerHTML : 'SUBMIT';
      
      const name = formElement.querySelector('[name="name"]').value;
      const phone = formElement.querySelector('[name="phone"]').value;
      const email = formElement.querySelector('[name="email"]').value;
      const company = formElement.querySelector('[name="company"]') ? formElement.querySelector('[name="company"]').value : '';
      const message = formElement.querySelector('[name="message"]') ? formElement.querySelector('[name="message"]').value : '';
      
      if (!name || !phone || !email) {
        alert('Please fill out Name, Phone, and Email.');
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'SENDING...';
      }

      const utmParams = getStoredUTMs();
      const subject = company 
        ? `RJSC Registration - Lead for "${company}"` 
        : 'RJSC Registration Service Inquiry';

      const payload = {
        name,
        email,
        phone,
        subject,
        message: `${message}\n\nProposed Company: ${company || 'Not Specified'}\nSource: Copied Layout Page`,
        ...utmParams
      };

      try {
        const response = await fetch('/api/contact-submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error('Submission failed');
        }

        alert('Success! E-Lawyers has received your request. We will contact you shortly.');

        // Trigger analytics conversions
        if (typeof window.trackConversion === 'function') {
          window.trackConversion('rjsc_lead_form');
        }
        
        if (typeof window.fbq === 'function') {
          window.fbq('track', 'Lead', { content_name: 'rjsc_copied_design' });
        }

        // Clear cached tracking parameters
        sessionStorage.removeItem(STORAGE_KEY);
        formElement.reset();

        // Redirect to WhatsApp
        const waMsgHeader = `📋 NEW RJSC LEAD - E-LAWYERS\n------------------------------\n`;
        const waMsgBody = `👤 Name: ${name}\n✉️ Email: ${email}\n📞 Phone: ${phone}\n🏢 Company: ${company || 'Not Specified'}\n📝 Message: ${message || 'RJSC Registration Services'}`;
        const waUrl = `https://wa.me/8801313583838?text=${encodeURIComponent(waMsgHeader + waMsgBody)}`;
        
        window.open(waUrl, '_blank');

      } catch (err) {
        console.error('Error submitting lead form:', err);
        alert('Failed to submit request. Please call us directly at +88 01335-230170-81.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        }
      }
    });
  }
});

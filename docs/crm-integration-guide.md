# Integration Guide — Connecting elawyersbd.com to CRM Lead Webhook

This guide provides technical specifications, code snippets, and instructions to automatically forward lead submissions from **[https://elawyersbd.com/](https://elawyersbd.com/)** into your CRM Lead Management System.

---

## 🎯 1. Integration Specifications

- **Webhook Endpoint**: `POST /api/leads/webhook`
- **Cloud Run Target**: `https://ais-dev-555tzr34dhbi3wwnbxb6v7-377563201649.asia-east1.run.app/api/leads/webhook`
- **Authentication**: Secret key validation (`secret` in payload JSON).

---

## 📡 2. Expected JSON Payload & Response

### Request JSON Body:
```json
{
  "secret": "YOUR_LEAD_WEBHOOK_SECRET_HERE",
  "leadData": {
    "name": "Anika Rahman",
    "email": "anika@designstudio.bd",
    "phone": "01677889900",
    "serviceInterest": "Income Tax & Corporate Advisory",
    "message": "Looking for tax consultation and corporate advisory quote",
    "source": "elawyersbd.com"
  }
}
```

### Success Response (`HTTP 200 OK` or `201 Created`):
```json
{
  "success": true,
  "message": "Website form lead ingested and auto-assigned.",
  "lead": {
    "id": "lead-web-1780000000000",
    "leadCode": "WEB-2026-9281",
    "customerName": "Anika Rahman",
    "phone": "01677889900",
    "email": "anika@designstudio.bd",
    "source": "elawyersbd.com",
    "productService": "Income Tax & Corporate Advisory",
    "status": "NEW",
    "priority": "MEDIUM",
    "assignedUserId": "user-EL009",
    "assignedUserName": "Muhammad Abdul Kader ACCA"
  }
}
```

---

## 💻 3. Integration Code Snippets

### Option A: Standard JavaScript (HTML / Custom Webform)

Add this script to your contact form on `https://elawyersbd.com/`:

```html
<form id="elawyersContactForm">
  <input type="text" id="custName" placeholder="Full Name *" required />
  <input type="tel" id="custPhone" placeholder="Phone Number *" required />
  <input type="email" id="custEmail" placeholder="Email Address" />
  <select id="custProduct">
    <option value="Income Tax & Advisory">Income Tax & Advisory</option>
    <option value="RJSC & Company Formation">RJSC & Company Formation</option>
    <option value="Trade License & BIN">Trade License & BIN</option>
  </select>
  <textarea id="custMessage" placeholder="Your Message / Requirement"></textarea>

  <button type="submit" id="submitBtn">Send Request</button>
</form>

<script>
document.getElementById('elawyersContactForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  btn.disabled = true;
  btn.innerText = 'Submitting...';

  const payload = {
    name: document.getElementById('custName').value,
    phone: document.getElementById('custPhone').value,
    email: document.getElementById('custEmail').value || undefined,
    product: document.getElementById('custProduct').value,
    message: document.getElementById('custMessage').value,
    source: 'elawyersbd.com Website'
  };

  try {
    const response = await fetch('http://localhost:5000/api/webhooks/webform', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const result = await response.json();
    if (result.success) {
      alert('Thank you! Your request has been received. Our team will contact you shortly.');
      document.getElementById('elawyersContactForm').reset();
    } else {
      alert(result.error || 'Failed to submit form.');
    }
  } catch (err) {
    console.error('CRM Webhook error:', err);
    alert('Connection error. Please try again.');
  } finally {
    btn.disabled = false;
    btn.innerText = 'Send Request';
  }
});
</script>
```

---

### Option B: WordPress (`functions.php` / Contact Form 7 Plugin)

If `elawyersbd.com` runs on WordPress, add this hook to `wp-content/themes/your-theme/functions.php`:

```php
add_action('wpcf7_before_send_mail', 'send_lead_to_elawyers_crm');
function send_lead_to_elawyers_crm($contact_form) {
    $submission = WPCF7_Submission::get_instance();
    if ($submission) {
        $posted_data = $submission->get_posted_data();

        $payload = array(
            'name'    => sanitize_text_field($posted_data['your-name']),
            'phone'   => sanitize_text_field($posted_data['your-phone']),
            'email'   => sanitize_email($posted_data['your-email']),
            'message' => sanitize_textarea_field($posted_data['your-message']),
            'product' => sanitize_text_field($posted_data['your-subject']),
            'source'  => 'elawyersbd.com (Contact Form 7)'
        );

        wp_remote_post('http://localhost:5000/api/webhooks/webform', array(
            'method'      => 'POST',
            'headers'     => array('Content-Type' => 'application/json; charset=utf-8'),
            'body'        => json_encode($payload),
            'data_format' => 'body',
        ));
    }
}
```

---

### Option C: Elementor Pro Webhook Action

1. Edit your Contact Form in **Elementor**.
2. Go to **Actions After Submit** -> Add **Webhook**.
3. In the **Webhook** section:
   - **Webhook URL**: `http://localhost:5000/api/webhooks/webform` (or production URL: `https://api.crm.elawyersbd.com/api/webhooks/webform`).
4. Save and Publish page.

---

## ⚡ What Happens When a Lead is Submitted?

1. **Instant Ingestion**: Lead is stored immediately with a unique `WEB-2026-XXXX` code.
2. **Round-Robin Auto-Assignment**: Assigned automatically to consultants (`EL001` – `EL023`).
3. **Push Notification**: FCM push notification sent instantly to the assigned sales agent's device.
4. **Real-Time Dashboard Sync**: Visible immediately under **[http://localhost:5173/leads](http://localhost:5173/leads)**.

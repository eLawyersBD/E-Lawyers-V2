export interface CRMLeadPayload {
  name: string;
  phone?: string;
  email?: string;
  message?: string;
  product?: string;
  serviceInterest?: string;
  source?: string;
  secret?: string;
}

export interface CRMLeadResponse {
  success: boolean;
  message?: string;
  error?: string;
  lead?: Record<string, any>;
}

/**
 * Sends a lead form submission payload to the CRM Lead Webhook.
 */
export async function sendLeadToCRM(
  payload: CRMLeadPayload,
  customEndpoint?: string
): Promise<CRMLeadResponse> {
  const targetUrl =
    customEndpoint ||
    import.meta.env.VITE_CRM_WEBHOOK_URL ||
    'https://ais-dev-555tzr34dhbi3wwnbxb6v7-377563201649.asia-east1.run.app/api/leads/webhook';

  const webhookSecret =
    payload.secret ||
    import.meta.env.VITE_CRM_LEAD_SECRET ||
    '2006';

  try {
    const formattedPayload = {
      secret: webhookSecret,
      leadData: {
        name: payload.name?.trim() || '',
        email: payload.email?.trim() || '',
        phone: payload.phone?.trim() || '',
        serviceInterest: payload.serviceInterest?.trim() || payload.product?.trim() || 'General Inquiry',
        message: payload.message?.trim() || '',
        source: payload.source?.trim() || 'elawyersbd.com',
      },
    };

    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formattedPayload),
    });

    if (response.ok) {
      console.log('Lead submitted successfully!');
      let data: any = {};
      try {
        data = await response.json();
      } catch {}
      return {
        success: true,
        message: data.message || 'Lead submitted successfully!',
        lead: data.lead,
      };
    } else {
      console.error('Failed to submit lead.');
      let errData: any = {};
      try {
        errData = await response.json();
      } catch {}
      return {
        success: false,
        error: errData.error || errData.message || `Failed to submit lead (HTTP ${response.status})`,
      };
    }
  } catch (error: any) {
    console.error('CRM Webhook Submission Error:', error);
    return {
      success: false,
      error: error.message || 'Connection error while submitting lead to CRM.',
    };
  }
}

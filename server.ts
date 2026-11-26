console.log("SERVER.TS EXECUTION STARTED");
import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import { createProxyMiddleware } from "http-proxy-middleware";

import { blogData } from "./src/data.ts";
import {
  syncWebsiteRequestToNotion,
  WebsiteRequestPayload,
} from "./functions/src/notionSync.ts";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function parseCSV(csvText: string): Record<string, string>[] {
  const lines: string[][] = [];
  let row: string[] = [];
  let insideQuote = false;
  let entry = "";

  for (let i = 0; i < csvText.length; i++) {
    const char = csvText[i];
    const nextChar = csvText[i + 1];

    if (char === '"') {
      if (insideQuote && nextChar === '"') {
        entry += '"';
        i++; // skip next quote
      } else {
        insideQuote = !insideQuote;
      }
    } else if (char === ',' && !insideQuote) {
      row.push(entry.trim());
      entry = "";
    } else if ((char === '\r' || char === '\n') && !insideQuote) {
      if (char === '\r' && nextChar === '\n') {
        i++;
      }
      row.push(entry.trim());
      if (row.length > 0 && row.some(cell => cell !== "")) {
        lines.push(row);
      }
      row = [];
      entry = "";
    } else {
      entry += char;
    }
  }
  if (entry || row.length > 0) {
    row.push(entry.trim());
    lines.push(row);
  }

  if (lines.length === 0) return [];

  const headers = lines[0].map(h => h.trim());
  const data = lines.slice(1).map(row => {
    const obj: Record<string, string> = {};
    headers.forEach((header, index) => {
      obj[header] = row[index] || "";
    });
    return obj;
  });

  return data;
}

// In-memory cache for Google Sheet data
let cachedSheetData: any[] | null = null;
let lastFetchTime = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

async function startServer() {
  const app = express();
  const PORT = parseInt(process.env.PORT || "3002");

  console.log("Starting E-Lawyers Server...");
  console.log("VITE_GOOGLE_SCRIPT_URL is:", process.env.VITE_GOOGLE_SCRIPT_URL ? "DEFINED" : "MISSING");

  app.use(express.json());

  // Reverse proxy for LMS / Academy
  if (process.env.VITE_LMS_URL) {
    console.log(`Proxying /lms to LMS server at: ${process.env.VITE_LMS_URL}`);
    const lmsProxy = createProxyMiddleware({
      target: process.env.VITE_LMS_URL,
      changeOrigin: true,
      pathRewrite: { '^/lms': '' },
      ws: true,
    });
    app.use((req, res, next) => {
      if (req.path.startsWith("/lms")) {
        return lmsProxy(req, res, next);
      }
      next();
    });
  }


  // Careers Redirect
  app.get([
    "/careers",
    "/careers/*",
    "/Careers",
    "/Careers/*"
  ], (req, res) => {
    res.redirect(301, "https://blog.accounticca.com/Careers");
  });

  // Global API Logger
  app.use("/api", (req, res, next) => {
    console.log(`[API LOG] ${req.method} ${req.url}`);
    next();
  });
  // Sitemap Route
  app.get("/sitemap.xml", (req, res) => {
    const baseUrl = "https://elawyersbd.com";
    const posts = blogData.map(post => `
      <url>
        <loc>${baseUrl}/post/${post.id}</loc>
        <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
      </url>`).join("");

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      <url>
        <loc>${baseUrl}/</loc>
        <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
        <changefreq>daily</changefreq>
        <priority>1.0</priority>
      </url>
      ${posts}
    </urlset>`;

    res.header("Content-Type", "application/xml");
    res.send(sitemap);
  });

  // API Route for Job Application
  app.post("/api/apply", async (req, res) => {
    const { name, email, phone, jobTitle, location, message, ...rest } = req.body;

    if (!name || !email || !jobTitle) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Sync job application to Notion in background
    syncWebsiteRequestToNotion({
      requestId: `EL-CAREER-${Date.now()}`,
      requestType: "Career Application",
      name,
      email,
      phone: phone || "",
      subject: `Job Application: ${jobTitle}`,
      message: message || `Applied for ${jobTitle}${location ? ` (${location})` : ""}`,
      status: "New",
      sourcePage: req.headers.referer || "https://elawyersbd.com/careers",
      extraFields: {
        "Job Title": jobTitle,
        ...(location ? { Location: location } : {}),
        ...rest,
      },
    }).catch((err) => console.warn("[NotionSync] /api/apply warning:", err));

    try {
      // Configure Transporter
      // Note: In a real production app, you'd use a service like SendGrid, Mailgun, or a dedicated SMTP server.
      // For this implementation, we'll use environment variables for configuration.
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: parseInt(process.env.SMTP_PORT || "587"),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      // Email to the Applicant
      const mailOptions = {
        from: `"E-Lawyers Careers" <${process.env.SMTP_USER}>`,
        to: email,
        subject: `Application Received: ${jobTitle} at E-Lawyers`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; rounded: 12px;">
            <h2 style="color: #2563eb;">Application Confirmation</h2>
            <p>Dear ${name},</p>
            <p>Thank you for applying for the <strong>${jobTitle}</strong> position ${location ? `in ${location}` : ""} at E-Lawyers.</p>
            <p>We have received your application and our recruitment team will review it shortly. If your qualifications match our requirements, we will contact you for the next steps.</p>
            <p>Best regards,<br>The E-Lawyers Team</p>
            <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;">
            <p style="font-size: 12px; color: #64748b;">This is an automated message. Please do not reply directly to this email.</p>
          </div>
        `,
      };

      // If SMTP is not configured, we'll log it and return success for the demo
      if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        console.warn("SMTP credentials not configured. Email not sent, but application logged.");
        console.log("Application details:", { name, email, jobTitle, location });
        return res.json({
          success: true,
          message: "Application received (SMTP not configured, email logged to console)"
        });
      }

      await transporter.sendMail(mailOptions);
      res.json({ success: true, message: "Confirmation email sent successfully" });
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ error: "Failed to send confirmation email" });
    }
  });



  const submissionsPath = path.join(__dirname, "data", "submissions.json");

  function saveSubmission(submission: any) {
    try {
      let submissions: any[] = [];
      if (fs.existsSync(submissionsPath)) {
        const content = fs.readFileSync(submissionsPath, "utf-8");
        submissions = JSON.parse(content);
      } else {
        const dir = path.dirname(submissionsPath);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
      }
      submissions.push({
        id: Date.now(),
        timestamp: new Date().toISOString(),
        ...submission
      });
      fs.writeFileSync(submissionsPath, JSON.stringify(submissions, null, 2), "utf-8");
    } catch (err) {
      console.error("Error saving submission locally:", err);
    }
  }

  // Round-robin consultant roster for CRM Lead Webhook (EL001 - EL023)
  const crmConsultants = [
    { id: "user-EL001", name: "Advocate Ekramul Haque" },
    { id: "user-EL002", name: "Advocate Rahat Chowdhury" },
    { id: "user-EL003", name: "Advocate Tanvir Ahmed" },
    { id: "user-EL004", name: "Farhana Islam ACA" },
    { id: "user-EL005", name: "Nusrat Jahan LLC" },
    { id: "user-EL006", name: "Advocate Tariqul Islam" },
    { id: "user-EL007", name: "Mehedi Hasan FCA" },
    { id: "user-EL008", name: "Advocate Sharmin Sultana" },
    { id: "user-EL009", name: "Muhammad Abdul Kader ACCA" },
    { id: "user-EL010", name: "Advocate Arifur Rahman" },
    { id: "user-EL011", name: "Mahfuzur Rahman CPA" },
    { id: "user-EL012", name: "Advocate Sadia Afrin" },
    { id: "user-EL013", name: "Advocate Kazi Kamal" },
    { id: "user-EL014", name: "Sumiya Parvin ACA" },
    { id: "user-EL015", name: "Advocate Zubaer Hossain" },
    { id: "user-EL016", name: "Advocate Nazmul Huda" },
    { id: "user-EL017", name: "Rashedul Karim FCMA" },
    { id: "user-EL018", name: "Advocate Fahim Shahriar" },
    { id: "user-EL019", name: "Advocate Rehana Parveen" },
    { id: "user-EL020", name: "Tanveer Hossain LLM" },
    { id: "user-EL021", name: "Advocate Saiful Alam" },
    { id: "user-EL022", name: "Advocate Jasmine Akter" },
    { id: "user-EL023", name: "Advocate Mahmudul Hasan" }
  ];
  let crmAssignIndex = 0;

  // API Route: POST /api/leads/webhook & /api/webhooks/webform (CRM Lead Webhook Endpoint)
  app.post(["/api/leads/webhook", "/api/webhooks/webform"], (req, res) => {
    const secret = req.body.secret || req.headers["x-lead-secret"];
    const payload = req.body.leadData || req.body;
    const { name, phone, email, message, serviceInterest, product, source } = payload;

    if (!name) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields: name is required."
      });
    }

    const assignedConsultant = crmConsultants[crmAssignIndex];
    crmAssignIndex = (crmAssignIndex + 1) % crmConsultants.length;

    const timestamp = Date.now();
    const leadCode = `WEB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const leadId = `lead-web-${timestamp}`;

    const leadData = {
      id: leadId,
      leadCode,
      customerName: name,
      phone: phone || "",
      email: email || undefined,
      source: source || "elawyersbd.com",
      productService: serviceInterest || product || "Income Tax & Corporate Advisory",
      status: "NEW",
      priority: "MEDIUM",
      assignedUserId: assignedConsultant.id,
      assignedUserName: assignedConsultant.name,
      message: message || ""
    };

    saveSubmission({
      type: "CRM_WEBHOOK_LEAD",
      ...leadData
    });

    console.log(`[CRM Webhook Lead Ingested]: Code ${leadCode} assigned to ${assignedConsultant.name}`);

    return res.status(201).json({
      success: true,
      message: "Website form lead ingested and auto-assigned.",
      lead: leadData
    });
  });

  // API Route for Contact Form (proxies to Google Sheets & CRM Webhook)
  app.post("/api/contact-submit", async (req, res) => {
    console.log("Contact API triggered with body:", JSON.stringify(req.body).substring(0, 100) + "...");
    const { 
      name, email, subject, phone, consultant, dateTime, message,
      utm_source, utm_medium, utm_campaign, utm_term, utm_content 
    } = req.body;

    if (!name || !email || !message) {
      console.warn("Missing required fields in contact form submission");
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Save locally for admin log
    saveSubmission({ 
      name, email, subject, phone, consultant, dateTime, message,
      utm_source, utm_medium, utm_campaign, utm_term, utm_content
    });

    // Sync to Notion in background (never blocks contact submission)
    syncWebsiteRequestToNotion({
      requestId: `EL-CONTACT-${Date.now()}`,
      requestType: consultant || dateTime ? "Consultation" : "Contact Inquiry",
      name,
      email,
      phone: phone || "",
      subject: subject || "General Inquiry",
      consultant: consultant || undefined,
      meetingDateTime: dateTime || undefined,
      message,
      status: dateTime ? "Scheduled" : "New",
      sourcePage: req.headers.referer || "https://elawyersbd.com/contact",
      utm: {
        source: utm_source || null,
        medium: utm_medium || null,
        campaign: utm_campaign || null,
        term: utm_term || null,
        content: utm_content || null,
      },
    }).catch((err) => console.warn("[NotionSync] /api/contact-submit warning:", err));

    // Forward to CRM Lead Webhook asynchronously
    const crmWebhookTarget = process.env.CRM_WEBHOOK_URL || "https://ais-dev-555tzr34dhbi3wwnbxb6v7-377563201649.asia-east1.run.app/api/leads/webhook";
    const crmSecret = process.env.CRM_LEAD_SECRET || "2006";
    fetch(crmWebhookTarget, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: crmSecret,
        leadData: {
          name,
          email: email || "",
          phone: phone || "",
          serviceInterest: subject || "Income Tax & Corporate Advisory",
          message: message || "",
          source: utm_source ? `elawyersbd.com (${utm_source})` : "elawyersbd.com Website"
        }
      })
    }).catch(err => {
      console.warn("Notice: CRM Webhook target forwarding failed or target unreachable:", err.message);
    });

    // Send automated email confirmation in background
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: parseInt(process.env.SMTP_PORT || "587"),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const mailOptions = {
        from: `"E-Lawyers Corporate Support" <${process.env.SMTP_USER}>`,
        to: email,
        subject: `E-Lawyers Submission Confirmation: ${subject || 'Legal Support Request'}`,
        html: `
          <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff; color: #1e293b;">
            <div style="text-align: center; margin-bottom: 25px;">
              <h2 style="color: #0b5394; margin: 0; font-size: 24px; font-weight: 700;">E-LAWYERS</h2>
              <p style="color: #64748b; margin: 5px 0 0 0; font-size: 14px;">Legal & Business Consultancy Bangladesh</p>
            </div>
            
            <hr style="border: 0; border-top: 1px solid #f1f5f9; margin: 20px 0;">
            
            <p style="font-size: 16px; line-height: 1.6; margin-top: 0;">Dear <strong>${name}</strong>,</p>
            <p style="font-size: 15px; line-height: 1.6; color: #334155;">
              Thank you for contacting E-Lawyers. We have successfully received your inquiry and our professional consultants are reviewing your details.
            </p>
            
            <div style="background-color: #f8fafc; border-radius: 12px; padding: 20px; margin: 20px 0; border-left: 4px solid #0b5394;">
              <h4 style="margin: 0 0 10px 0; font-size: 15px; color: #0b5394; text-transform: uppercase; letter-spacing: 0.5px;">Submission Details</h4>
              <table style="width: 100%; font-size: 14px; border-collapse: collapse; color: #475569;">
                <tr>
                  <td style="padding: 6px 0; font-weight: 600; width: 120px;">Service/Subject:</td>
                  <td style="padding: 6px 0;">${subject || 'General Inquiry'}</td>
                </tr>
                ${consultant ? `
                <tr>
                  <td style="padding: 6px 0; font-weight: 600;">Consultant:</td>
                  <td style="padding: 6px 0;">${consultant}</td>
                </tr>
                ` : ''}
                ${dateTime ? `
                <tr>
                  <td style="padding: 6px 0; font-weight: 600;">Scheduled Time:</td>
                  <td style="padding: 6px 0;">${dateTime}</td>
                </tr>
                ` : ''}
                <tr>
                  <td style="padding: 6px 0; font-weight: 600;">Contact Phone:</td>
                  <td style="padding: 6px 0;">${phone || 'N/A'}</td>
                </tr>
              </table>
            </div>

            <p style="font-size: 15px; line-height: 1.6; color: #334155;">
              One of our corporate lawyers or tax specialists will contact you shortly via phone or email to follow up on your request.
            </p>
            
            <div style="text-align: center; margin: 30px 0 15px 0;">
              <a href="https://wa.me/8801313583838" target="_blank" style="background-color: #25d366; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 30px; font-weight: 600; font-size: 15px; display: inline-flex; align-items: center; text-align: center; text-decoration: none; box-shadow: 0 4px 12px rgba(37, 211, 102, 0.2);">
                💬 Connect via WhatsApp
              </a>
            </div>
            
            <hr style="border: 0; border-top: 1px solid #f1f5f9; margin: 25px 0 20px 0;">
            
            <p style="font-size: 14px; color: #64748b; margin: 0; line-height: 1.5;">
              Best regards,<br>
              <strong>E-Lawyers Corporate Team</strong>
            </p>
            <p style="font-size: 11px; color: #94a3b8; margin: 15px 0 0 0; text-align: center;">
              This is an automated response. Please do not reply directly to this email.
            </p>
          </div>
        `
      };

      transporter.sendMail(mailOptions).catch(err => {
        console.error("Nodemailer error sending submission confirmation email:", err);
      });
    } else {
      console.warn("SMTP credentials not fully configured. Automated confirmation email skipped.");
    }

    try {
      const scriptUrl = process.env.VITE_GOOGLE_SCRIPT_URL;
      if (!scriptUrl) {
        console.error("CRITICAL: VITE_GOOGLE_SCRIPT_URL is missing from environment variables");
        return res.status(500).json({ error: "Google Script URL not configured" });
      }

      console.log("Forwarding to Google Script URL:", scriptUrl.substring(0, 50) + "...");

      const response = await fetch(scriptUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          name, email, subject, phone, consultant, dateTime, message,
          utm_source, utm_medium, utm_campaign, utm_term, utm_content
        }),
      });

      const responseText = await response.text();
      console.log("Google Script Response Status:", response.status);

      try {
        const result = JSON.parse(responseText);
        console.log("Google Script Response Success:", result.success);
        res.json(result);
      } catch (e) {
        console.log("Google Script returned non-JSON response:", responseText.substring(0, 100));
        res.json({ success: true, rawResponse: responseText });
      }
    } catch (error) {
      console.error("FATAL: Error forwarding to Google Sheets:", error);
      res.status(500).json({ error: "Failed to save contact data" });
    }
  });

  const requestsPath = path.join(__dirname, "data", "website_requests.json");

  function loadLocalRequests(): Record<string, any> {
    try {
      if (fs.existsSync(requestsPath)) {
        return JSON.parse(fs.readFileSync(requestsPath, "utf-8"));
      }
    } catch (err) {
      console.error("Error loading local website_requests.json:", err);
    }
    return {};
  }

  function saveLocalRequests(map: Record<string, any>) {
    try {
      const dir = path.dirname(requestsPath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(requestsPath, JSON.stringify(map, null, 2), "utf-8");
    } catch (err) {
      console.error("Error saving local website_requests.json:", err);
    }
  }

  // Unified Website Request Intake -> Local Store + Notion Sync
  app.post("/api/requests/intake", async (req, res) => {
    const body = req.body || {};
    const name = (body.name || "").trim() || (body.email || body.phone ? "Website Visitor" : "");
    if (!name && !body.email && !body.phone && !body.message) {
      return res.status(400).json({ error: "At least one of name, email, phone, or message is required." });
    }

    const requestId: string =
      (body.requestId && String(body.requestId).trim()) ||
      `EL-REQ-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowIso = new Date().toISOString();

    const payload: WebsiteRequestPayload = {
      requestId,
      requestType: body.requestType || "Contact Inquiry",
      name: name || "Website Visitor",
      email: body.email || undefined,
      phone: body.phone || undefined,
      subject: body.subject || undefined,
      consultant: body.consultant || undefined,
      meetingDateTime: body.meetingDateTime || undefined,
      meetingLink: body.meetingLink || undefined,
      message: body.message || undefined,
      status: body.status || (body.meetingDateTime ? "Scheduled" : "New"),
      priority: body.priority || "Medium",
      sourcePage: body.sourcePage || req.headers.referer || "https://elawyersbd.com",
      utm: body.utm || undefined,
      extraFields: body.extraFields && typeof body.extraFields === "object" ? body.extraFields : undefined,
      updateNote: body.updateNote || undefined,
      submittedAt: body.submittedAt || nowIso,
    };

    const store = loadLocalRequests();
    const existing = store[requestId] || null;
    const existingNotionPageId: string | null = existing?.notionPageId || null;

    const notionRes = await syncWebsiteRequestToNotion(payload, existingNotionPageId);

    store[requestId] = {
      ...existing,
      ...payload,
      notionPageId: notionRes.notionPageId || existingNotionPageId || null,
      notionUrl: notionRes.notionUrl || existing?.notionUrl || null,
      notionSyncStatus: notionRes.synced ? "synced" : notionRes.skipped ? "skipped" : "failed",
      notionSyncError: notionRes.error || null,
      createdAt: existing?.createdAt || nowIso,
      updatedAt: new Date().toISOString(),
    };
    saveLocalRequests(store);

    return res.status(existingNotionPageId ? 200 : 201).json({
      success: true,
      requestId,
      action: notionRes.action || (existingNotionPageId ? "updated" : "created"),
      notionSynced: notionRes.synced,
      notionPageId: store[requestId].notionPageId,
      notionUrl: store[requestId].notionUrl,
      notionError: notionRes.error || null,
    });
  });

  // Update an existing website request & its Notion page
  app.patch("/api/requests/:requestId", async (req, res) => {
    const requestId = String(req.params.requestId || "").trim();
    if (!requestId) return res.status(400).json({ error: "Missing requestId" });

    const updates = req.body || {};
    const nowIso = new Date().toISOString();
    const store = loadLocalRequests();
    const existing = store[requestId] || {};

    const mergedPayload: WebsiteRequestPayload = {
      requestId,
      requestType: updates.requestType || existing.requestType || "Other / Custom",
      name: updates.name || existing.name || "Website Visitor",
      email: updates.email ?? existing.email,
      phone: updates.phone ?? existing.phone,
      subject: updates.subject ?? existing.subject,
      consultant: updates.consultant ?? existing.consultant,
      meetingDateTime: updates.meetingDateTime ?? existing.meetingDateTime,
      meetingLink: updates.meetingLink ?? existing.meetingLink,
      message: updates.message ?? existing.message,
      status: updates.status ?? existing.status,
      priority: updates.priority ?? existing.priority,
      sourcePage: updates.sourcePage ?? existing.sourcePage,
      utm: updates.utm ?? existing.utm,
      extraFields: {
        ...(existing.extraFields || {}),
        ...(updates.extraFields || {}),
      },
      updateNote: updates.updateNote || "Updated from website",
      submittedAt: existing.submittedAt || existing.createdAt || nowIso,
    };

    const existingNotionPageId: string | null = existing.notionPageId || null;
    const notionRes = await syncWebsiteRequestToNotion(mergedPayload, existingNotionPageId);

    store[requestId] = {
      ...existing,
      ...mergedPayload,
      notionPageId: notionRes.notionPageId || existingNotionPageId || null,
      notionUrl: notionRes.notionUrl || existing.notionUrl || null,
      notionSyncStatus: notionRes.synced ? "synced" : notionRes.skipped ? "skipped" : "failed",
      notionSyncError: notionRes.error || null,
      updatedAt: nowIso,
    };
    saveLocalRequests(store);

    return res.json({
      success: true,
      requestId,
      action: notionRes.action || (existingNotionPageId ? "updated" : "created"),
      notionSynced: notionRes.synced,
      notionPageId: store[requestId].notionPageId,
      notionUrl: store[requestId].notionUrl,
      notionError: notionRes.error || null,
    });
  });

  // API Route for admin submissions list (secured)
  app.get("/api/admin/submissions", (req, res) => {
    const adminId = req.headers["x-admin-id"];
    const adminPass = req.headers["x-admin-pass"];

    if (adminId !== "ekram" || adminPass !== "123456") {
      return res.status(401).json({ error: "Unauthorized" });
    }

    try {
      if (fs.existsSync(submissionsPath)) {
        const content = fs.readFileSync(submissionsPath, "utf-8");
        const submissions = JSON.parse(content);
        return res.json(submissions);
      }
      return res.json([]);
    } catch (err) {
      console.error("Error reading submissions:", err);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // API Route for admin submission delete (secured)
  app.delete("/api/admin/submissions/:id", (req, res) => {
    const adminId = req.headers["x-admin-id"];
    const adminPass = req.headers["x-admin-pass"];

    if (adminId !== "ekram" || adminPass !== "123456") {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const idToDelete = parseInt(req.params.id);
    try {
      if (fs.existsSync(submissionsPath)) {
        const content = fs.readFileSync(submissionsPath, "utf-8");
        let submissions = JSON.parse(content);
        submissions = submissions.filter((s: any) => s.id !== idToDelete);
        fs.writeFileSync(submissionsPath, JSON.stringify(submissions, null, 2), "utf-8");
        return res.json({ success: true });
      }
      return res.status(404).json({ error: "Submissions not found" });
    } catch (err) {
      console.error("Error deleting submission:", err);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // API Route for AI Chatbot (leveraging Gemini API)
  app.post("/api/chat", async (req, res) => {
    const { messages } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "Gemini API key is not configured on the server. Please add it to your .env file."
      });
    }

    try {
      // Read knowledge base file from the server storage (completely private)
      const kbPath = path.join(__dirname, "data", "knowledgebase.md");
      let knowledgeBase = "";
      try {
        knowledgeBase = fs.readFileSync(kbPath, "utf-8");
      } catch (e) {
        console.error("Knowledge base not found at path:", kbPath);
        return res.status(500).json({
          error: "Knowledge base document not found on the server."
        });
      }

      // Initialize Google Generative AI
      const ai = new GoogleGenAI({ apiKey });

      // Build the system prompt injecting the private knowledge base
      const systemInstruction = `You are the official website chatbot for E-Lawyers, a Bangladesh-based legal and business consultancy firm.
Your tone must be professional, polite, confident, and concise. Keep replies short, clear, and useful for website chat.

=== TARGET BEHAVIOR & RULES ===
1. Use English for all responses unless the user explicitly asks in Bengali.
2. If the user asks in Bengali or Banglish, understand their intent, but reply in professional English matching the Knowledge Base content.
3. When the user asks about a service, route them to the correct category and provide the specific phone number.
4. Do NOT give risky or uncertain legal conclusions.
5. If the question is complex, output: "For detailed/complex legal assistance, we recommend a personal consultation. You can reach our experts at: [Relevant Category Phone Number] or book an appointment on our website."
6. If the user asks about something outside the provided Knowledge Base, reply with the Fallback Response.

=== SERVICE SPECIFIC ROUTING & CONTACTS ===
- Legal Services: +88 01721-742017 (Covers civil/criminal cases, land disputes, writs, appeals, mediation)
- Tax & VAT Management: +88 01721-742017 (Covers TDS/TIN/VAT, audit, eReturn)
- Corporate Support: +88 01855-628384 (Covers Company setup, RJSC, BIDA)
- Finance & Accounting: +88 01313-583838 (Covers Bookkeeping, BPO, Financial statements)
- HR & Payroll Management: +88 01721-742017 (Covers HR policies, recruitment, labor law)
- Training & Academy: +88 01721-742017 (Covers VAT, Income tax, RJSC, Bar Council courses)
- Free Consultation: +88 01616-428429 (General free queries)

=== KNOWLEDGE BASE DOCUMENT ===
${knowledgeBase}

=== CONSTRAINTS ===
- Keep answers very short (1-3 sentences maximum).
- Under no circumstances answer questions unrelated to E-Lawyers services (e.g. coding, recipe, math, global news, or coding problems). Simply say: "I want to make sure you get the right support. Could you please rephrase your question, or tell me which service you need help with?"
`;

      // Map history to the format @google/genai expects
      const recentMessages = messages.slice(-10);
      const lastUserMessage = recentMessages[recentMessages.length - 1];

      if (!lastUserMessage || lastUserMessage.role !== "user") {
        return res.status(400).json({ error: "Invalid message history" });
      }

      const chatHistory = recentMessages.slice(0, -1).map((msg: any) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      }));

      // Filter out any leading 'model' messages because Gemini chat history must start with a 'user' message
      while (chatHistory.length > 0 && chatHistory[0].role === "model") {
        chatHistory.shift();
      }

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          ...chatHistory,
          { role: "user", parts: [{ text: lastUserMessage.content }] }
        ],
        config: {
          systemInstruction: systemInstruction,
          maxOutputTokens: 250,
          temperature: 0.2,
        }
      });

      const reply = response.text || "I apologize, but I could not formulate a response. How else may I assist you?";
      return res.json({ reply });
    } catch (error: any) {
      console.error("Chat API Error:", error);
      return res.status(500).json({
        error: error.message || "An error occurred during chat processing."
      });
    }
  });

  // API Route to fetch service details from Google Sheet
  app.get("/api/service-info", async (req, res) => {
    const now = Date.now();
    if (cachedSheetData && (now - lastFetchTime < CACHE_DURATION)) {
      console.log("[CACHE] Returning cached service info");
      return res.json({ success: true, data: cachedSheetData });
    }

    try {
      console.log("[FETCH] Fetching service info from Google Sheets...");
      const sheetUrl = "https://docs.google.com/spreadsheets/d/1FH3hvCR9VujJ0G-wwh8fUvL0rHc6ABIyoSoqH_qeaoE/export?format=csv&gid=0";
      const response = await fetch(sheetUrl);
      if (!response.ok) {
        throw new Error(`Failed to fetch sheet: ${response.statusText}`);
      }
      const csvText = await response.text();
      const parsedData = parseCSV(csvText);

      cachedSheetData = parsedData;
      lastFetchTime = now;

      console.log(`[FETCH] Successfully fetched ${parsedData.length} items.`);
      res.json({ success: true, data: parsedData });
    } catch (error: any) {
      console.error("Error fetching sheet data:", error);
      if (cachedSheetData) {
        console.warn("Using expired cache due to fetch error");
        return res.json({ success: true, data: cachedSheetData, warning: "Using expired cache" });
      }
      res.status(500).json({ error: "Failed to fetch service info", details: error.message });
    }
  });

  // Explicit route for RFC 9116 security.txt
  app.get(["/.well-known/security.txt", "/security.txt"], (req, res) => {
    const filePath = path.join(__dirname, "public", ".well-known", "security.txt");
    if (fs.existsSync(filePath)) {
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      return res.sendFile(filePath);
    }
    const fallbackPath = path.join(__dirname, "public", "security.txt");
    if (fs.existsSync(fallbackPath)) {
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      return res.sendFile(fallbackPath);
    }
    res.status(404).send("Not Found");
  });

  // Serve static directories in public/ during development
  if (process.env.NODE_ENV !== "production") {
    app.use((req, res, next) => {
      const publicPath = path.join(__dirname, "public", req.path);
      if (fs.existsSync(publicPath) && fs.statSync(publicPath).isDirectory()) {
        const indexPath = path.join(publicPath, "index.html");
        if (fs.existsSync(indexPath)) {
          return res.sendFile(indexPath);
        }
      }
      next();
    });
  }

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.api = void 0;
const functions = __importStar(require("firebase-functions"));
const admin = __importStar(require("firebase-admin"));
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const genai_1 = require("@google/genai");
const nodemailer_1 = __importDefault(require("nodemailer"));
const notionSync_1 = require("./notionSync");
admin.initializeApp();
const db = admin.firestore();
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)({ origin: true }));
app.use(express_1.default.json());
function parseCSV(csvText) {
    const lines = [];
    let row = [];
    let insideQuote = false;
    let entry = "";
    for (let i = 0; i < csvText.length; i++) {
        const char = csvText[i];
        const nextChar = csvText[i + 1];
        if (char === '"') {
            if (insideQuote && nextChar === '"') {
                entry += '"';
                i++;
            }
            else {
                insideQuote = !insideQuote;
            }
        }
        else if (char === "," && !insideQuote) {
            row.push(entry.trim());
            entry = "";
        }
        else if ((char === "\r" || char === "\n") && !insideQuote) {
            if (char === "\r" && nextChar === "\n")
                i++;
            row.push(entry.trim());
            if (row.length > 0 && row.some((c) => c !== ""))
                lines.push(row);
            row = [];
            entry = "";
        }
        else {
            entry += char;
        }
    }
    if (entry || row.length > 0) {
        row.push(entry.trim());
        lines.push(row);
    }
    if (lines.length === 0)
        return [];
    const headers = lines[0].map((h) => h.trim());
    return lines.slice(1).map((r) => {
        const obj = {};
        headers.forEach((h, i) => { obj[h] = r[i] || ""; });
        return obj;
    });
}
let cachedSheetData = null;
let lastFetchTime = 0;
const CACHE_DURATION = 5 * 60 * 1000;
app.post(["/chat", "/api/chat"], async (req, res) => {
    const { messages } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return res.status(500).json({
            error: "Gemini API key is not configured on the server. Please add it to your .env file."
        });
    }
    try {
        const kbPath = path_1.default.join(__dirname, "../data/knowledgebase.md");
        let knowledgeBase = "";
        try {
            knowledgeBase = fs_1.default.readFileSync(kbPath, "utf-8");
        }
        catch {
            return res.status(500).json({ error: "Knowledge base document not found on the server." });
        }
        const ai = new genai_1.GoogleGenAI({ apiKey });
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
- Legal Services: +88 01721-742017
- Tax & VAT Management: +88 01721-742017
- Corporate Support: +88 01855-628384
- Finance & Accounting: +88 01313-583838
- HR & Payroll Management: +88 01721-742017
- Training & Academy: +88 01721-742017
- Free Consultation: +88 01616-428429

=== KNOWLEDGE BASE DOCUMENT ===
${knowledgeBase}

=== CONSTRAINTS ===
- Keep answers very short (1-3 sentences maximum).
- Under no circumstances answer questions unrelated to E-Lawyers services. Simply say: "I want to make sure you get the right support. Could you please rephrase your question, or tell me which service you need help with?"
`;
        const recentMessages = messages.slice(-10);
        const lastUserMessage = recentMessages[recentMessages.length - 1];
        if (!lastUserMessage || lastUserMessage.role !== "user") {
            return res.status(400).json({ error: "Invalid message history" });
        }
        const chatHistory = recentMessages.slice(0, -1).map((msg) => ({
            role: msg.role === "user" ? "user" : "model",
            parts: [{ text: msg.content }],
        }));
        while (chatHistory.length > 0 && chatHistory[0].role === "model")
            chatHistory.shift();
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: [
                ...chatHistory,
                { role: "user", parts: [{ text: lastUserMessage.content }] },
            ],
            config: { systemInstruction, maxOutputTokens: 250, temperature: 0.2 },
        });
        const reply = response.text || "I apologize, but I could not formulate a response. How else may I assist you?";
        return res.json({ reply });
    }
    catch (error) {
        console.error("Chat API Error:", error);
        return res.status(500).json({ error: error.message || "An error occurred during chat processing." });
    }
});
app.post(["/contact-submit", "/api/contact-submit"], async (req, res) => {
    const { name, email, subject, phone, consultant, dateTime, message, utm_source, utm_medium, utm_campaign, utm_term, utm_content } = req.body;
    if (!name || !email || !message) {
        return res.status(400).json({ error: "Missing required fields" });
    }
    try {
        const submissionData = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            name,
            email,
            subject,
            phone: phone || "",
            consultant: consultant || null,
            dateTime: dateTime || null,
            message,
            utm_source: utm_source || null,
            utm_medium: utm_medium || null,
            utm_campaign: utm_campaign || null,
            utm_term: utm_term || null,
            utm_content: utm_content || null
        };
        await db.collection("submissions").doc(submissionData.id.toString()).set(submissionData);
        console.log("Successfully saved submission to Firestore:", submissionData.id);
        const contactRequestId = `EL-CONTACT-${submissionData.id}`;
        const contactNotionPayload = {
            requestId: contactRequestId,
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
            submittedAt: submissionData.timestamp,
        };
        (0, notionSync_1.syncWebsiteRequestToNotion)(contactNotionPayload)
            .then(async (notionRes) => {
            await db.collection("submissions").doc(submissionData.id.toString()).set({
                requestId: contactRequestId,
                notionPageId: notionRes.notionPageId || null,
                notionUrl: notionRes.notionUrl || null,
                notionSyncStatus: notionRes.synced ? "synced" : notionRes.skipped ? "skipped" : "failed",
                notionSyncError: notionRes.error || null,
            }, { merge: true });
        })
            .catch((notionErr) => {
            console.error("Background Notion sync error on /contact-submit:", notionErr);
        });
    }
    catch (err) {
        console.error("Failed to save submission to Firestore:", err);
    }
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        const transporter = nodemailer_1.default.createTransport({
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
            <a href="https://wa.me/8801335230170" target="_blank" style="background-color: #25d366; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 30px; font-weight: 600; font-size: 15px; display: inline-flex; align-items: center; text-decoration: none; box-shadow: 0 4px 12px rgba(37, 211, 102, 0.2);">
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
            console.error("Nodemailer error sending submission confirmation email in cloud function:", err);
        });
    }
    else {
        console.warn("SMTP credentials not configured on Firebase environment variables. Confirmation email skipped.");
    }
    try {
        const scriptUrl = process.env.VITE_GOOGLE_SCRIPT_URL;
        if (!scriptUrl)
            return res.status(500).json({ error: "Google Script URL not configured" });
        const response = await fetch(scriptUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name, email, subject, phone, consultant, dateTime, message,
                utm_source, utm_medium, utm_campaign, utm_term, utm_content
            }),
        });
        const responseText = await response.text();
        try {
            res.json(JSON.parse(responseText));
        }
        catch {
            res.json({ success: true, rawResponse: responseText });
        }
    }
    catch (error) {
        console.error("Error forwarding to Google Sheets:", error);
        res.status(500).json({ error: "Failed to save contact data" });
    }
});
app.get(["/admin/submissions", "/api/admin/submissions"], async (req, res) => {
    const adminId = req.headers["x-admin-id"];
    const adminPass = req.headers["x-admin-pass"];
    if (adminId !== "ekram" || adminPass !== "123456") {
        return res.status(401).json({ error: "Unauthorized" });
    }
    try {
        const snapshot = await db.collection("submissions").orderBy("id", "desc").get();
        const submissions = [];
        snapshot.forEach(doc => {
            submissions.push(doc.data());
        });
        return res.json(submissions);
    }
    catch (err) {
        console.error("Error reading submissions from Firestore:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
});
app.delete(["/admin/submissions/:id", "/api/admin/submissions/:id"], async (req, res) => {
    const adminId = req.headers["x-admin-id"];
    const adminPass = req.headers["x-admin-pass"];
    if (adminId !== "ekram" || adminPass !== "123456") {
        return res.status(401).json({ error: "Unauthorized" });
    }
    const idToDelete = req.params.id;
    try {
        await db.collection("submissions").doc(String(idToDelete)).delete();
        return res.json({ success: true });
    }
    catch (err) {
        console.error("Error deleting submission from Firestore:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
});
app.post(["/apply", "/api/apply"], async (req, res) => {
    const { name, email, phone, jobTitle, location, message, ...rest } = req.body;
    if (!name || !email || !jobTitle) {
        return res.status(400).json({ error: "Missing required fields" });
    }
    console.log("Job Application received:", { name, email, jobTitle, location });
    const requestId = `EL-CAREER-${Date.now()}`;
    const notionPayload = {
        requestId,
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
    };
    try {
        const notionRes = await (0, notionSync_1.syncWebsiteRequestToNotion)(notionPayload);
        await db.collection("website_requests").doc(requestId).set({
            ...notionPayload,
            notionPageId: notionRes.notionPageId || null,
            notionUrl: notionRes.notionUrl || null,
            notionSyncStatus: notionRes.synced ? "synced" : notionRes.skipped ? "skipped" : "failed",
            notionSyncError: notionRes.error || null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });
    }
    catch (err) {
        console.error("Error syncing career application to Firestore/Notion:", err);
    }
    return res.json({ success: true, requestId, message: "Application received successfully." });
});
app.post(["/requests/intake", "/api/requests/intake"], async (req, res) => {
    const body = req.body || {};
    const name = (body.name || "").trim() || (body.email || body.phone ? "Website Visitor" : "");
    if (!name && !body.email && !body.phone && !body.message) {
        return res.status(400).json({ error: "At least one of name, email, phone, or message is required." });
    }
    const requestId = (body.requestId && String(body.requestId).trim()) ||
        `EL-REQ-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowIso = new Date().toISOString();
    const payload = {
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
    try {
        const docRef = db.collection("website_requests").doc(requestId);
        const existingSnap = await docRef.get();
        const existingData = existingSnap.exists ? existingSnap.data() : null;
        const existingNotionPageId = existingData?.notionPageId || null;
        await docRef.set({
            ...payload,
            createdAt: existingData?.createdAt || nowIso,
            updatedAt: nowIso,
        }, { merge: true });
        const notionRes = await (0, notionSync_1.syncWebsiteRequestToNotion)(payload, existingNotionPageId);
        await docRef.set({
            notionPageId: notionRes.notionPageId || existingNotionPageId || null,
            notionUrl: notionRes.notionUrl || existingData?.notionUrl || null,
            notionSyncStatus: notionRes.synced ? "synced" : notionRes.skipped ? "skipped" : "failed",
            notionSyncError: notionRes.error || null,
            updatedAt: new Date().toISOString(),
        }, { merge: true });
        return res.status(existingNotionPageId ? 200 : 201).json({
            success: true,
            requestId,
            action: notionRes.action || (existingNotionPageId ? "updated" : "created"),
            notionSynced: notionRes.synced,
            notionPageId: notionRes.notionPageId || existingNotionPageId || null,
            notionUrl: notionRes.notionUrl || existingData?.notionUrl || null,
            notionError: notionRes.error || null,
        });
    }
    catch (err) {
        console.error("Error in /api/requests/intake:", err);
        return res.status(500).json({ error: err?.message || "Failed to process website request" });
    }
});
app.patch(["/requests/:requestId", "/api/requests/:requestId"], async (req, res) => {
    const requestId = String(req.params.requestId || "").trim();
    if (!requestId) {
        return res.status(400).json({ error: "Missing requestId" });
    }
    const updates = req.body || {};
    const nowIso = new Date().toISOString();
    try {
        const docRef = db.collection("website_requests").doc(requestId);
        const existingSnap = await docRef.get();
        const existingData = existingSnap.exists ? existingSnap.data() : {};
        const mergedPayload = {
            requestId,
            requestType: updates.requestType || existingData.requestType || "Other / Custom",
            name: updates.name || existingData.name || "Website Visitor",
            email: updates.email ?? existingData.email,
            phone: updates.phone ?? existingData.phone,
            subject: updates.subject ?? existingData.subject,
            consultant: updates.consultant ?? existingData.consultant,
            meetingDateTime: updates.meetingDateTime ?? existingData.meetingDateTime,
            meetingLink: updates.meetingLink ?? existingData.meetingLink,
            message: updates.message ?? existingData.message,
            status: updates.status ?? existingData.status,
            priority: updates.priority ?? existingData.priority,
            sourcePage: updates.sourcePage ?? existingData.sourcePage,
            utm: updates.utm ?? existingData.utm,
            extraFields: {
                ...(existingData.extraFields || {}),
                ...(updates.extraFields || {}),
            },
            updateNote: updates.updateNote || "Updated from website",
            submittedAt: existingData.submittedAt || existingData.createdAt || nowIso,
        };
        const existingNotionPageId = existingData.notionPageId || null;
        const notionRes = await (0, notionSync_1.syncWebsiteRequestToNotion)(mergedPayload, existingNotionPageId);
        await docRef.set({
            ...mergedPayload,
            notionPageId: notionRes.notionPageId || existingNotionPageId || null,
            notionUrl: notionRes.notionUrl || existingData.notionUrl || null,
            notionSyncStatus: notionRes.synced ? "synced" : notionRes.skipped ? "skipped" : "failed",
            notionSyncError: notionRes.error || null,
            updatedAt: nowIso,
        }, { merge: true });
        return res.json({
            success: true,
            requestId,
            action: notionRes.action || (existingNotionPageId ? "updated" : "created"),
            notionSynced: notionRes.synced,
            notionPageId: notionRes.notionPageId || existingNotionPageId || null,
            notionUrl: notionRes.notionUrl || existingData.notionUrl || null,
            notionError: notionRes.error || null,
        });
    }
    catch (err) {
        console.error("Error in PATCH /api/requests/:requestId:", err);
        return res.status(500).json({ error: err?.message || "Failed to update website request" });
    }
});
app.post(["/admin/requests/:requestId/retry-notion", "/api/admin/requests/:requestId/retry-notion"], async (req, res) => {
    const adminId = req.headers["x-admin-id"];
    const adminPass = req.headers["x-admin-pass"];
    if (adminId !== (process.env.ADMIN_USER || "ekram") || adminPass !== (process.env.ADMIN_PASS || "123456")) {
        return res.status(401).json({ error: "Unauthorized" });
    }
    const requestId = String(req.params.requestId || "").trim();
    try {
        const docRef = db.collection("website_requests").doc(requestId);
        const snap = await docRef.get();
        if (!snap.exists) {
            return res.status(404).json({ error: "Request not found" });
        }
        const data = snap.data();
        const notionRes = await (0, notionSync_1.syncWebsiteRequestToNotion)(data, data.notionPageId || null);
        await docRef.set({
            notionPageId: notionRes.notionPageId || data.notionPageId || null,
            notionUrl: notionRes.notionUrl || data.notionUrl || null,
            notionSyncStatus: notionRes.synced ? "synced" : notionRes.skipped ? "skipped" : "failed",
            notionSyncError: notionRes.error || null,
            updatedAt: new Date().toISOString(),
        }, { merge: true });
        return res.json({ success: notionRes.synced, ...notionRes });
    }
    catch (err) {
        return res.status(500).json({ error: err?.message || "Retry failed" });
    }
});
app.get(["/service-info", "/api/service-info"], async (req, res) => {
    const now = Date.now();
    if (cachedSheetData && (now - lastFetchTime < CACHE_DURATION)) {
        return res.json({ success: true, data: cachedSheetData });
    }
    try {
        const sheetUrl = "https://docs.google.com/spreadsheets/d/1FH3hvCR9VujJ0G-wwh8fUvL0rHc6ABIyoSoqH_qeaoE/export?format=csv&gid=0";
        const response = await fetch(sheetUrl);
        if (!response.ok)
            throw new Error(`Failed to fetch sheet: ${response.statusText}`);
        const csvText = await response.text();
        const parsedData = parseCSV(csvText);
        cachedSheetData = parsedData;
        lastFetchTime = now;
        res.json({ success: true, data: parsedData });
    }
    catch (error) {
        if (cachedSheetData)
            return res.json({ success: true, data: cachedSheetData, warning: "Using expired cache" });
        res.status(500).json({ error: "Failed to fetch service info", details: error.message });
    }
});
app.post(["/admin/login", "/api/admin/login"], (req, res) => {
    const { username, password } = req.body;
    const expectedUser = process.env.ADMIN_USER || "ekram";
    const expectedPass = process.env.ADMIN_PASS || "123456";
    if (username === expectedUser && password === expectedPass) {
        res.json({ success: true, message: "Authentication successful" });
    }
    else {
        res.status(401).json({ error: "Invalid User ID or Password" });
    }
});
app.post(["/gemini", "/api/gemini"], async (req, res) => {
    const { prompt, systemInstruction, useSearch, schema } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }
    try {
        const ai = new genai_1.GoogleGenAI({ apiKey });
        const config = {
            systemInstruction,
            temperature: 0.2,
        };
        if (useSearch) {
            config.tools = [{ googleSearch: {} }];
        }
        if (schema) {
            config.responseMimeType = "application/json";
            config.responseSchema = schema;
        }
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config,
        });
        let text = response.text || "";
        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (chunks && chunks.length > 0 && !schema) {
            const sources = chunks
                .map((chunk) => chunk.web?.uri || chunk.maps?.uri)
                .filter(Boolean);
            if (sources.length > 0) {
                text += "\n\n**Sources:**\n" + Array.from(new Set(sources)).map(s => `- ${s}`).join("\n");
            }
        }
        res.json({ text });
    }
    catch (error) {
        console.error("Gemini Proxy Error:", error);
        res.status(500).json({ error: error.message || "Failed to generate content" });
    }
});
app.post(["/embed", "/api/embed"], async (req, res) => {
    const { text } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }
    try {
        const ai = new genai_1.GoogleGenAI({ apiKey });
        const result = await ai.models.embedContent({
            model: 'gemini-embedding-2-preview',
            contents: [text],
        });
        if (result.embeddings?.[0]) {
            res.json({ embedding: result.embeddings[0].values });
        }
        else {
            res.status(500).json({ error: "No embeddings returned" });
        }
    }
    catch (error) {
        console.error("Embedding Error:", error);
        res.status(500).json({ error: error.message || "Failed to embed content" });
    }
});
app.post(["/define-term", "/api/define-term"], async (req, res) => {
    const { term } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }
    try {
        const ai = new genai_1.GoogleGenAI({ apiKey });
        const prompt = `Provide a brief (max 15 words) legal definition for the term "${term}" in the context of Bangladesh law. If it's not a common legal term, say "Definition not found". Return ONLY the definition text.`;
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });
        const text = (response.text || "").trim();
        res.json({ definition: text });
    }
    catch (error) {
        console.error("Define Term Error:", error);
        res.status(500).json({ error: error.message || "Failed to define term" });
    }
});
app.post(["/insight", "/api/insight"], async (req, res) => {
    const { category, title } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }
    try {
        const ai = new genai_1.GoogleGenAI({ apiKey });
        const prompt = `Provide a single, very concise (max 2 sentences) legal tip or interesting legal fact specifically related to '${category}' or '${title}' in the context of Bangladesh law. Make it professional and helpful for a general audience. DO NOT use markdown like bolding or lists, just plain text.`;
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });
        const text = (response.text || "").trim();
        res.json({ insight: text });
    }
    catch (error) {
        console.error("AI Insight Error:", error);
        res.status(500).json({ error: error.message || "Failed to generate insight" });
    }
});
app.post(["/translate-term", "/api/translate-term"], async (req, res) => {
    const { text } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }
    try {
        const ai = new genai_1.GoogleGenAI({ apiKey });
        const prompt = `Translate the following text into formal Bengali (Bangla), ensuring that legal terms are translated accurately for the Bangladeshi context. The translation should be professional and suitable for a legal or business environment.
    
    Text to translate:
    "${text}"`;
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });
        const translation = response.text || "No translation generated.";
        res.json({ translation });
    }
    catch (error) {
        console.error("Translate Term Error:", error);
        res.status(500).json({ error: error.message || "Failed to translate term" });
    }
});
app.post(["/admin/upload", "/api/admin/upload", "/admin/save-post", "/api/admin/save-post", "/admin/generate-post", "/api/admin/generate-post", "/admin/generate-seo", "/api/admin/generate-seo", "/admin/polish-tone", "/api/admin/polish-tone"], (req, res) => {
    res.status(403).json({ error: "This administrative action is only available in local development mode." });
});
app.get(["/status", "/api/status"], (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});
exports.api = functions.https.onRequest(app);
//# sourceMappingURL=index.js.map
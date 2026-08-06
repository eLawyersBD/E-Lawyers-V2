import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import fs from "fs";
import { GoogleGenAI, Type } from "@google/genai";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import multer from "multer";

import { blogData } from "./src/data.ts";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = parseInt(process.env.PORT || "3005");

  app.use(express.json());

  // Sitemap Route
  app.get("/sitemap.xml", (req, res) => {
    const baseUrl = "https://blog.elawyersbd.com";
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
    const { name, email, jobTitle, location } = req.body;

    if (!name || !email || !jobTitle) {
      return res.status(400).json({ error: "Missing required fields" });
    }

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

  // API Route for chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(500).json({
          error: "Gemini API key is not configured on the server. Please add it to your .env file."
        });
      }

      // Read knowledge base file
      const kbPath = path.join(process.cwd(), "data", "knowledgebase.md");
      let knowledgeBase = "";
      try {
        knowledgeBase = fs.readFileSync(kbPath, "utf-8");
      } catch (e) {
        return res.status(500).json({
          error: "Knowledge base document not found on the server."
        });
      }

      // Initialize Google Gen AI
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

      // Format messages history
      const recentMessages = messages.slice(-10);
      const lastUserMessage = recentMessages[recentMessages.length - 1];
      if (!lastUserMessage || lastUserMessage.role !== "user") {
        return res.status(400).json({ error: "Invalid message history" });
      }

      const chatHistory = recentMessages.slice(0, -1).map((msg: any) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      }));

      // Gemini history starts with user
      while (chatHistory.length > 0 && chatHistory[0].role === "model") {
        chatHistory.shift();
      }

      // Initialize Gemini Chat session
      const chat = ai.chats.create({
        model: "gemini-2.5-flash",
        history: chatHistory,
        config: {
          systemInstruction: systemInstruction,
          maxOutputTokens: 250,
          temperature: 0.2,
        }
      });

      const result = await chat.sendMessage({ message: lastUserMessage.content });
      const textResponse = result.text || "";

      res.json({ reply: textResponse });
    } catch (error: any) {
      console.error("Chat API Error:", error);
      res.status(500).json({
        error: error.message || "An error occurred during chat processing."
      });
    }
  });

  // Initialize R2 Client
  const s3Client = new S3Client({
    region: "auto",
    endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: process.env.R2_ACCESS_KEY_ID || "",
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || "",
    },
  });

  // Configure multer memory storage
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: 5 * 1024 * 1024, // 5MB limit
    },
  });

  // API Route to upload files directly to Cloudflare R2
  app.post("/api/admin/upload", upload.single("file"), async (req, res) => {
    const adminId = req.headers["x-admin-id"];
    const adminPass = req.headers["x-admin-pass"];
    const expectedUser = process.env.ADMIN_USER || "ekram";
    const expectedPass = process.env.ADMIN_PASS || "123456";

    if (adminId !== expectedUser || adminPass !== expectedPass) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    try {
      const ext = path.extname(file.originalname).toLowerCase();
      const uniqueFilename = `blog_${Date.now()}_${Math.floor(Math.random() * 10000)}${ext}`;

      // Upload to R2 Bucket
      await s3Client.send(
        new PutObjectCommand({
          Bucket: process.env.R2_BUCKET_NAME || "essentialdraftingtools",
          Key: uniqueFilename,
          Body: file.buffer,
          ContentType: file.mimetype,
        })
      );

      // Construct public URL
      const publicUrl = `${process.env.R2_PUBLIC_URL || "https://pub-1d8caf41922f46e1952565fc23269fb3.r2.dev"}/${uniqueFilename}`;

      res.json({ success: true, url: publicUrl });
    } catch (err: any) {
      console.error("R2 Upload Error:", err);
      res.status(500).json({ error: err.message || "Failed to upload file to Cloudflare R2" });
    }
  });

  // API Route to save/update generated blog post in src/data.ts
  app.post("/api/admin/save-post", async (req, res) => {
    const adminId = req.headers["x-admin-id"];
    const adminPass = req.headers["x-admin-pass"];
    const expectedUser = process.env.ADMIN_USER || "ekram";
    const expectedPass = process.env.ADMIN_PASS || "123456";

    if (adminId !== expectedUser || adminPass !== expectedPass) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { post } = req.body;
    if (!post || !post.id) {
      return res.status(400).json({ error: "Invalid post data" });
    }

    try {
      const dataPath = path.join(__dirname, "src", "data.ts");
      if (!fs.existsSync(dataPath)) {
        return res.status(404).json({ error: "data.ts file not found" });
      }

      let fileContent = fs.readFileSync(dataPath, "utf-8");
      
      const postId = post.id;
      const idRegex = new RegExp(`(['"]?id['"]?\\s*:\\s*${postId}\\b)`);
      const match = fileContent.match(idRegex);
      
      const postString = JSON.stringify(post, null, 2);

      if (match && match.index !== undefined) {
        // Found existing post!
        const idPos = match.index;
        
        // Find opening brace { searching backwards
        let startPos = -1;
        for (let i = idPos; i >= 0; i--) {
          if (fileContent[i] === '{') {
            startPos = i;
            break;
          }
        }
        
        if (startPos === -1) {
          return res.status(500).json({ error: "Could not find start of existing post object" });
        }
        
        // Find matching closing brace }
        let braceCount = 0;
        let endPos = -1;
        for (let i = startPos; i < fileContent.length; i++) {
          if (fileContent[i] === '{') {
            braceCount++;
          } else if (fileContent[i] === '}') {
            braceCount--;
            if (braceCount === 0) {
              if (fileContent[i + 1] === ',') {
                endPos = i + 2;
              } else {
                endPos = i + 1;
              }
              break;
            }
          }
        }
        
        if (endPos === -1) {
          return res.status(500).json({ error: "Could not find end of existing post object" });
        }
        
        // Indent the JSON representation to match data.ts style
        const indentedPost = postString.replace(/\n/g, "\n  ");
        fileContent = fileContent.slice(0, startPos) + indentedPost + "," + fileContent.slice(endPos);
      } else {
        // New post! Insert at the start of blogDataRaw array
        const searchStr = "export const blogDataRaw = [";
        const index = fileContent.indexOf(searchStr);
        if (index === -1) {
          return res.status(500).json({ error: "Could not locate blogDataRaw in data.ts" });
        }
        
        const insertPos = index + searchStr.length;
        const indentedPost = "\n  " + postString.replace(/\n/g, "\n  ") + ",";
        fileContent = fileContent.slice(0, insertPos) + indentedPost + fileContent.slice(insertPos);
      }
      
      fs.writeFileSync(dataPath, fileContent, "utf-8");
      res.json({ success: true, message: "Post saved successfully to data.ts!" });
    } catch (err: any) {
      console.error("Save Post Error:", err);
      res.status(500).json({ error: err.message || "Failed to save post to file." });
    }
  });

  // API Route to verify admin login
  app.post("/api/admin/login", (req, res) => {
    const { username, password } = req.body;
    const expectedUser = process.env.ADMIN_USER || "ekram";
    const expectedPass = process.env.ADMIN_PASS || "123456";

    if (username === expectedUser && password === expectedPass) {
      res.json({ success: true, message: "Authentication successful" });
    } else {
      res.status(401).json({ error: "Invalid User ID or Password" });
    }
  });

  // API Route to proxy general AI content generation requests (callGemini)
  app.post("/api/gemini", async (req, res) => {
    const { prompt, systemInstruction, useSearch, schema } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const config: any = {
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
          .map((chunk: any) => chunk.web?.uri || chunk.maps?.uri)
          .filter(Boolean);
        if (sources.length > 0) {
          text += "\n\n**Sources:**\n" + Array.from(new Set(sources)).map(s => `- ${s}`).join("\n");
        }
      }

      res.json({ text });
    } catch (error: any) {
      console.error("Gemini Proxy Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate content" });
    }
  });

  // API Route to proxy content embeddings
  app.post("/api/embed", async (req, res) => {
    const { text } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const result = await ai.models.embedContent({
        model: 'gemini-embedding-2-preview',
        contents: [text],
      });
      if (result.embeddings?.[0]) {
        res.json({ embedding: result.embeddings[0].values });
      } else {
        res.status(500).json({ error: "No embeddings returned" });
      }
    } catch (error: any) {
      console.error("Embedding Error:", error);
      res.status(500).json({ error: error.message || "Failed to embed content" });
    }
  });

  // API Route to proxy legal term definition queries
  app.post("/api/define-term", async (req, res) => {
    const { term } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Provide a brief (max 15 words) legal definition for the term "${term}" in the context of Bangladesh law. If it's not a common legal term, say "Definition not found". Return ONLY the definition text.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });
      const text = (response.text || "").trim();
      res.json({ definition: text });
    } catch (error: any) {
      console.error("Define Term Error:", error);
      res.status(500).json({ error: error.message || "Failed to define term" });
    }
  });

  // API Route to proxy per-post legal insights
  app.post("/api/insight", async (req, res) => {
    const { category, title } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Provide a single, very concise (max 2 sentences) legal tip or interesting legal fact specifically related to '${category}' or '${title}' in the context of Bangladesh law. Make it professional and helpful for a general audience. DO NOT use markdown like bolding or lists, just plain text.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });
      const text = (response.text || "").trim();
      res.json({ insight: text });
    } catch (error: any) {
      console.error("AI Insight Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate insight" });
    }
  });

  // API Route to proxy text translations into Bengali
  app.post("/api/translate-term", async (req, res) => {
    const { text } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Translate the following text into formal Bengali (Bangla), ensuring that legal terms are translated accurately for the Bangladeshi context. The translation should be professional and suitable for a legal or business environment.
      
      Text to translate:
      "${text}"`;
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });
      const translation = response.text || "No translation generated.";
      res.json({ translation });
    } catch (error: any) {
      console.error("Translate Term Error:", error);
      res.status(500).json({ error: error.message || "Failed to translate term" });
    }
  });

  // API Route to generate AI blog posts (development only, secured)
  app.post("/api/admin/generate-post", async (req, res) => {
    const adminId = req.headers["x-admin-id"];
    const adminPass = req.headers["x-admin-pass"];
    const expectedUser = process.env.ADMIN_USER || "ekram";
    const expectedPass = process.env.ADMIN_PASS || "123456";

    if (adminId !== expectedUser || adminPass !== expectedPass) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { topic, category, author, schema } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const systemInstruction = `You are a highly qualified corporate lawyer, tax advocate, and compliance consultant in Bangladesh.
Your task is to generate a comprehensive, highly accurate, and professional legal guide based on the user's topic.

Strict Rules:
1. The guidelines, deadlines, rates, and process steps must accurately reflect current laws of Bangladesh (e.g. Income Tax Act 2023, VAT Act 2012, Companies Act 1994, Labor Act 2006).
2. The language must be formal, detailed, authoritative, yet clear.
3. Do not use generic placeholders. All information (e.g., ad valorem court fees, specific deadlines, tax slab rates, or penalty sections) must be concrete.
4. You must output the response as a single valid JSON object matching the requested schema.
5. Generate the complete post in English, and also provide the full, accurate translation in formal Bengali under the "bengali" key.`;

      const prompt = `Create a detailed legal and compliance guide for Bangladesh.
Topic: "${topic}"
Category: "${category}"
Author: "${author}"

Please generate all fields required by the schema. The process should have 5 to 8 clear steps. The case study should be a realistic scenario illustrating the legal application of this topic. The penalties section should describe the legal consequences of non-compliance. Include both English and Bengali translations.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: schema,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Generate Post Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate blog post" });
    }
  });

  // API Route to generate SEO tags/metadata (development only, secured)
  app.post("/api/admin/generate-seo", async (req, res) => {
    const adminId = req.headers["x-admin-id"];
    const adminPass = req.headers["x-admin-pass"];
    const expectedUser = process.env.ADMIN_USER || "ekram";
    const expectedPass = process.env.ADMIN_PASS || "123456";

    if (adminId !== expectedUser || adminPass !== expectedPass) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { title, intro, category, schema } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Generate 3-5 tags, a compelling SEO meta description (max 150 characters), and 5-8 SEO keywords for this Bangladeshi legal/compliance guide:
      Title: "${title}"
      Intro: "${intro}"
      Category: "${category}"`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: schema,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Generate SEO Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate SEO metadata" });
    }
  });

  // API Route to polish draft tone (development only, secured)
  app.post("/api/admin/polish-tone", async (req, res) => {
    const adminId = req.headers["x-admin-id"];
    const adminPass = req.headers["x-admin-pass"];
    const expectedUser = process.env.ADMIN_USER || "ekram";
    const expectedPass = process.env.ADMIN_PASS || "123456";

    if (adminId !== expectedUser || adminPass !== expectedPass) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { fields, language, schema } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const languageLabel = language === 'en' 
        ? 'formal English suitable for a professional legal consultancy firm in Bangladesh' 
        : 'formal, professional, and grammatically correct Bengali suitable for a legal publication';

      const prompt = `Polish the language, tone, and grammar of this guide's section to be in ${languageLabel}. Ensure all facts, numbers, rates, and legal deadlines are strictly preserved. Return the polished fields as JSON.
      
      Fields to polish:
      Title: "${fields.title}"
      Intro: "${fields.intro}"
      Guidelines: "${fields.guidelines}"
      CaseStudy: "${fields.caseStudy}"
      Penalties: "${fields.penalties}"`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: schema,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Polish Tone Error:", error);
      res.status(500).json({ error: error.message || "Failed to polish draft tone" });
    }
  });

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

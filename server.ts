import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

import { blogData } from "./src/data.ts";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3001;

  app.use(express.json());

  // Sitemap Route
  app.get("/sitemap.xml", (req, res) => {
    const baseUrl = "https://ais-dev-pqkywfbilhgmoejmhrv7up-253248843329.asia-east1.run.app";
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

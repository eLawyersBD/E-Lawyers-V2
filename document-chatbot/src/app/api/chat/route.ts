import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";
import path from "path";

// Initialize Gemini API Key from server environment
const apiKey = process.env.GEMINI_API_KEY;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is not configured on the server. Please add it to your .env.local file." },
        { status: 500 }
      );
    }

    // Read knowledge base file from the server storage (completely private)
    const kbPath = path.join(process.cwd(), "data", "knowledgebase.md");
    let knowledgeBase = "";
    try {
      knowledgeBase = fs.readFileSync(kbPath, "utf-8");
    } catch (e) {
      return NextResponse.json(
        { error: "Knowledge base document not found on the server." },
        { status: 500 }
      );
    }

    // Initialize Google Generative AI
    const genAI = new GoogleGenerativeAI(apiKey);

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

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: systemInstruction,
      generationConfig: {
        maxOutputTokens: 250,
        temperature: 0.2, // Low temperature for factual consistency
      }
    });

    // Map history to the format Gemini expects:
    // { role: "user" | "model", parts: [{ text: string }] }
    // We only take the last 10 messages to keep request size small and fast
    const recentMessages = messages.slice(-10);
    
    // The last message is the current user input
    const lastUserMessage = recentMessages[recentMessages.length - 1];
    if (!lastUserMessage || lastUserMessage.role !== "user") {
      return NextResponse.json({ error: "Invalid message history" }, { status: 400 });
    }

    const chatHistory = recentMessages.slice(0, -1).map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    // Filter out any leading 'model' messages because Gemini chat history must start with a 'user' message
    while (chatHistory.length > 0 && chatHistory[0].role === "model") {
      chatHistory.shift();
    }

    const chat = model.startChat({
      history: chatHistory,
    });

    const result = await chat.sendMessage(lastUserMessage.content);
    const textResponse = result.response.text();

    return NextResponse.json({ reply: textResponse });
  } catch (error: any) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { error: error.message || "An error occurred during chat processing." },
      { status: 500 }
    );
  }
}

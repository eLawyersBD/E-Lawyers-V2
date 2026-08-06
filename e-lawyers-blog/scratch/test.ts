import { GoogleGenAI } from '@google/genai';
import * as dotenv from 'dotenv';
dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey });

async function test() {
  const prompt = 'a professional high quality illustration for a legal blog post cover. Style: Minimalist corporate digital art. Color theme: slates, golds, and deep blues. No text.';
  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=576&nologo=true&seed=12345`;

  try {
    console.log(`Testing URL with localhost headers: ${url}`);
    const response = await fetch(url, {
      headers: {
        'Origin': 'http://localhost:3005',
        'Referer': 'http://localhost:3005/admin',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    console.log(`Response status: ${response.status}`);
    console.log(`Response headers:`, JSON.stringify(Object.fromEntries(response.headers.entries())));
    if (response.ok) {
      const buffer = await response.arrayBuffer();
      console.log(`SUCCESS! bytes: ${buffer.byteLength}`);
    } else {
      const text = await response.text();
      console.log(`FAILED! body:`, text.substring(0, 200));
    }
  } catch (e: any) {
    console.error(`ERROR:`, e.message);
  }
}

test();


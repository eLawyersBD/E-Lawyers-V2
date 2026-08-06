import { GoogleGenAI } from '@google/genai';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { blogDataRaw } from '../src/data';

// Load environment variables
dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error('Error: GEMINI_API_KEY is not defined in .env file.');
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outputDir = path.join(__dirname, '../public/images/posts');

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateImageWithRetry(post: any, retries = 5, delay = 5000): Promise<string | null> {
  const prompt = `A professional, high-quality flat vector illustration for a legal consultancy blog post.
Title: "${post.title}"
Topic Context: ${post.intro}
Style: Clean, premium, sophisticated corporate branding art. Modern workspace or legal scale concepts.
Color Palette: Deep blues, slates, golds, and subtle emerald highlights.
Important: Do not include any text, words, letters, or numbers in the illustration.`;

  let attempt = 1;
  while (attempt <= retries) {
    try {
      console.log(`[POST ${post.id}] Calling Gemini API (Attempt ${attempt}/${retries})...`);
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: prompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: '16:9',
          },
        },
      });

      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData?.data) {
            return part.inlineData.data;
          }
        }
      }
      throw new Error('No image data found in response.');
    } catch (error: any) {
      const errorMsg = error.message || '';
      const isQuotaError = errorMsg.includes('429') || 
                           errorMsg.includes('RESOURCE_EXHAUSTED') ||
                           errorMsg.includes('Quota exceeded') ||
                           errorMsg.includes('rate limits');
                           
      if (isQuotaError) {
        console.warn(`[POST ${post.id}] Quota exceeded (429). Waiting 65 seconds before retry...`);
        await sleep(65000);
        continue; // Retry without incrementing attempt
      }

      console.error(`[POST ${post.id}] Attempt ${attempt} failed:`, errorMsg || error);
      if (attempt < retries) {
        const backoff = delay * Math.pow(2, attempt - 1);
        console.log(`[POST ${post.id}] Retrying in ${backoff}ms...`);
        await sleep(backoff);
        attempt++;
      } else {
        return null;
      }
    }
  }
  return null;
}

async function main() {
  console.log(`Starting image generation for ${blogDataRaw.length} posts...`);
  console.log(`Output directory: ${outputDir}`);

  let successCount = 0;
  let skipCount = 0;
  let failCount = 0;

  for (const post of blogDataRaw) {
    const filename = `post-${post.id}.png`;
    const filepath = path.join(outputDir, filename);

    // Skip if already generated
    if (fs.existsSync(filepath)) {
      console.log(`[POST ${post.id}] Image already exists. Skipping.`);
      skipCount++;
      continue;
    }

    const base64Data = await generateImageWithRetry(post);
    if (base64Data) {
      fs.writeFileSync(filepath, Buffer.from(base64Data, 'base64'));
      console.log(`[POST ${post.id}] Saved image to ${filename}`);
      successCount++;
      // Polite delay between successful requests to prevent API rate limit issues
      await sleep(2500);
    } else {
      console.error(`[POST ${post.id}] Failed to generate image.`);
      failCount++;
      await sleep(1000);
    }
  }

  console.log('\n--- Generation Summary ---');
  console.log(`Total Posts: ${blogDataRaw.length}`);
  console.log(`Successfully Generated: ${successCount}`);
  console.log(`Skipped (Already Exist): ${skipCount}`);
  console.log(`Failed: ${failCount}`);
}

main().catch((err) => {
  console.error('Fatal error running generator:', err);
});

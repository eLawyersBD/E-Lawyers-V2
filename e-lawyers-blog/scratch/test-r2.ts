import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import dotenv from "dotenv";
import path from "path";

// Load environment variables from .env
dotenv.config({ path: path.resolve(process.cwd(), ".env") });

const accountId = process.env.R2_ACCOUNT_ID;
const accessKeyId = process.env.R2_ACCESS_KEY_ID;
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
const bucketName = process.env.R2_BUCKET_NAME;

async function runTest() {
  console.log(`\n==========================================`);
  console.log(`Testing with credentials from .env:`);
  console.log(`R2 Account ID: ${accountId}`);
  console.log(`R2 Access Key ID: ${accessKeyId ? accessKeyId.slice(0, 5) + "..." : "undefined"} (length: ${accessKeyId?.length})`);
  console.log(`R2 Secret Access Key: ${secretAccessKey ? secretAccessKey.slice(0, 5) + "..." : "undefined"} (length: ${secretAccessKey?.length})`);
  console.log(`R2 Bucket Name: ${bucketName}`);

  if (!accountId || !accessKeyId || !secretAccessKey || !bucketName) {
    console.error("❌ Missing required environment variables in .env!");
    return;
  }

  const client = new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId,
      secretAccessKey
    }
  });

  try {
    const key = `test_${Date.now()}.txt`;
    await client.send(
      new PutObjectCommand({
        Bucket: bucketName,
        Key: key,
        Body: Buffer.from("Connection test from e-lawyers-blog scratch/test-r2.ts"),
        ContentType: "text/plain"
      })
    );
    console.log(`✅ SUCCESS! This credential combination works. Uploaded as: ${key}`);
  } catch (err: any) {
    console.error(`❌ FAILED! Error:`, err);
  }
}

runTest();


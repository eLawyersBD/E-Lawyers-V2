import fs from "fs";
import path from "path";

async function testUpload() {
  const filePath = path.resolve(process.cwd(), "scratch", "test.ts"); // Use an existing text file as content
  if (!fs.existsSync(filePath)) {
    console.error("❌ Test file does not exist");
    return;
  }

  console.log(`Reading test file from: ${filePath}`);
  const fileBuffer = fs.readFileSync(filePath);
  
  // Construct a multipart body manually to avoid external libraries
  const boundary = "----WebKitFormBoundary" + Math.random().toString(36).slice(2);
  const filename = "test-upload.txt";
  const contentType = "text/plain";

  const header = 
    `--${boundary}\r\n` +
    `Content-Disposition: form-data; name="file"; filename="${filename}"\r\n` +
    `Content-Type: ${contentType}\r\n\r\n`;
  const footer = `\r\n--${boundary}--\r\n`;

  const payload = Buffer.concat([
    Buffer.from(header, "utf-8"),
    fileBuffer,
    Buffer.from(footer, "utf-8")
  ]);

  console.log(`Sending upload request to http://localhost:3005/api/admin/upload...`);
  try {
    const res = await fetch("http://localhost:3005/api/admin/upload", {
      method: "POST",
      headers: {
        "x-admin-id": "ekram",
        "x-admin-pass": "123456",
        "Content-Type": `multipart/form-data; boundary=${boundary}`,
        "Content-Length": payload.length.toString()
      },
      body: payload
    });

    console.log(`Response status: ${res.status}`);
    const data: any = await res.json();
    console.log(`Response data:`, data);

    if (res.ok && data.success) {
      console.log(`✅ SUCCESS! File uploaded successfully to R2 through API endpoint.`);
      console.log(`Uploaded URL: ${data.url}`);
    } else {
      console.error(`❌ FAILED! API error:`, data.error || data);
    }
  } catch (err: any) {
    console.error(`❌ FAILED! Network error:`, err);
  }
}

testUpload();

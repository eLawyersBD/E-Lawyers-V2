const path = require('path');
const fs = require('fs');

const bannersDir = path.join(__dirname, '../services_banners');
console.log("__dirname is:", __dirname);
console.log("Resolved bannersDir is:", bannersDir);

if (fs.existsSync(bannersDir)) {
  const files = fs.readdirSync(bannersDir);
  console.log(`Found ${files.length} files in resolved bannersDir.`);
  if (files.length > 0) {
    console.log("Sample files:", files.slice(0, 5));
  }
} else {
  console.log("resolved bannersDir does not exist!");
}

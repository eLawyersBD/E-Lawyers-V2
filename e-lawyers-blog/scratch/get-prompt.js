import fs from 'fs';
import path from 'path';

const now = Date.now();
const twoDays = 2 * 24 * 60 * 60 * 1000;

function traverse(dir) {
  let files;
  try {
    files = fs.readdirSync(dir);
  } catch (e) {
    return;
  }
  for (const file of files) {
    if (file === 'node_modules' || file === '.git' || file === 'dist' || file === '.firebase') continue;
    const fullPath = path.join(dir, file);
    try {
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        traverse(fullPath);
      } else {
        if (now - stat.mtimeMs < twoDays) {
          console.log(`MODIFIED: ${fullPath} (${new Date(stat.mtimeMs).toISOString()})`);
        }
      }
    } catch (e) {}
  }
}

traverse('f:\\E Lawyers V1');
traverse('C:\\Users\\Ekram\\.gemini\\antigravity-ide\\brain');

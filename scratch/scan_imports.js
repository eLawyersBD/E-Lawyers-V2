import fs from 'fs';
import path from 'path';

const src4 = 'D:/trade-license-registration-in-bangladesh (4)/src';
const targetBase = 'd:/E Lawyers V2/src';

console.log('=== Starting Scan of Imports ===');

function getAllFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir, { withFileTypes: true });
  list.forEach(file => {
    const fullPath = path.join(dir, file.name);
    if (file.isDirectory()) {
      results = results.concat(getAllFiles(fullPath));
    } else if (file.name.endsWith('.ts') || file.name.endsWith('.tsx')) {
      results.push(fullPath);
    }
  });
  return results;
}

const files = getAllFiles(src4);

files.forEach(filePath => {
  const relPath = path.relative(src4, filePath);
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    if (line.includes('from ') && (line.includes("'") || line.includes('"'))) {
      console.log(`[${relPath}:${idx + 1}] ${line.trim()}`);
    }
  });
});

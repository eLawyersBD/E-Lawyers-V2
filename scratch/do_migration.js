import fs from 'fs';
import path from 'path';

const src4 = 'D:/trade-license-registration-in-bangladesh (4)/src';
const v2Root = 'd:/E Lawyers V2';
const v2Src = path.join(v2Root, 'src');

console.log('=== Starting Migration from D:\\trade-license-registration-in-bangladesh (4) ===');

// 1. Copy firebase-applet-config.json
const fbConfigSrc = 'D:/trade-license-registration-in-bangladesh (4)/firebase-applet-config.json';
const fbConfigDest = path.join(v2Root, 'firebase-applet-config.json');
if (fs.existsSync(fbConfigSrc)) {
  fs.copyFileSync(fbConfigSrc, fbConfigDest);
  console.log('Copied firebase-applet-config.json');
}

// Helper to replace import specifiers
function transformImports(content, fileContext) {
  let updated = content;

  if (fileContext === 'component') {
    // In src/components/trade-license/*.tsx
    updated = updated.replace(/from\s+['"]\.\.\/types['"]/g, "from '../../types/tradeLicenseTypes'");
    updated = updated.replace(/from\s+['"]\.\/types['"]/g, "from '../../types/tradeLicenseTypes'");
    updated = updated.replace(/from\s+['"]\.\.\/data['"]/g, "from '../../data/tradeLicenseData'");
    updated = updated.replace(/from\s+['"]\.\/data['"]/g, "from '../../data/tradeLicenseData'");
    updated = updated.replace(/from\s+['"]\.\.\/lib\/metaPixel['"]/g, "from '../../lib/tradeLicenseMetaPixel'");
    updated = updated.replace(/from\s+['"]\.\/lib\/metaPixel['"]/g, "from '../../lib/tradeLicenseMetaPixel'");
    updated = updated.replace(/from\s+['"]\.\.\/lib\/googleAuthAndSheets['"]/g, "from '../../lib/googleAuthAndSheets'");
    updated = updated.replace(/from\s+['"]\.\/lib\/googleAuthAndSheets['"]/g, "from '../../lib/googleAuthAndSheets'");
  } else if (fileContext === 'data') {
    // In src/data/tradeLicenseData.ts
    updated = updated.replace(/from\s+['"]\.\/types['"]/g, "from '../types/tradeLicenseTypes'");
  } else if (fileContext === 'lib-meta') {
    // In src/lib/tradeLicenseMetaPixel.ts
    updated = updated.replace(/from\s+['"]\.\.\/types['"]/g, "from '../types/tradeLicenseTypes'");
    updated = updated.replace(/from\s+['"]\.\/types['"]/g, "from '../types/tradeLicenseTypes'");
  } else if (fileContext === 'lib-sheets') {
    // In src/lib/googleAuthAndSheets.ts
    updated = updated.replace(/from\s+['"]\.\.\/types['"]/g, "from '../types/tradeLicenseTypes'");
    updated = updated.replace(/from\s+['"]\.\/types['"]/g, "from '../types/tradeLicenseTypes'");
  } else if (fileContext === 'page') {
    // In src/pages/TradeLicenseLandingPage.tsx
    updated = updated.replace(/from\s+['"]\.\/types['"]/g, "from '../types/tradeLicenseTypes'");
    updated = updated.replace(/from\s+['"]\.\/data['"]/g, "from '../data/tradeLicenseData'");
    updated = updated.replace(/from\s+['"]\.\/lib\/metaPixel['"]/g, "from '../lib/tradeLicenseMetaPixel'");
    updated = updated.replace(/from\s+['"]\.\/lib\/googleAuthAndSheets['"]/g, "from '../lib/googleAuthAndSheets'");
    updated = updated.replace(/from\s+['"]\.\/components\//g, "from '../components/trade-license/");
    
    // Change export default function App() to export default function TradeLicenseLandingPage()
    updated = updated.replace(/export default function App\(\)/g, "export default function TradeLicenseLandingPage()");
  }

  return updated;
}

// 2. Types
const typesContent = fs.readFileSync(path.join(src4, 'types.ts'), 'utf8');
fs.writeFileSync(path.join(v2Src, 'types/tradeLicenseTypes.ts'), typesContent, 'utf8');
console.log('Updated types/tradeLicenseTypes.ts');

// 3. Data
const dataContent = fs.readFileSync(path.join(src4, 'data.ts'), 'utf8');
fs.writeFileSync(path.join(v2Src, 'data/tradeLicenseData.ts'), transformImports(dataContent, 'data'), 'utf8');
console.log('Updated data/tradeLicenseData.ts');

// 4. Libs
const metaContent = fs.readFileSync(path.join(src4, 'lib/metaPixel.ts'), 'utf8');
fs.writeFileSync(path.join(v2Src, 'lib/tradeLicenseMetaPixel.ts'), transformImports(metaContent, 'lib-meta'), 'utf8');
console.log('Updated lib/tradeLicenseMetaPixel.ts');

const sheetsContent = fs.readFileSync(path.join(src4, 'lib/googleAuthAndSheets.ts'), 'utf8');
fs.writeFileSync(path.join(v2Src, 'lib/googleAuthAndSheets.ts'), transformImports(sheetsContent, 'lib-sheets'), 'utf8');
console.log('Updated lib/googleAuthAndSheets.ts');

// 5. Components
const compDir = path.join(src4, 'components');
const compFiles = fs.readdirSync(compDir);
const targetCompDir = path.join(v2Src, 'components/trade-license');
if (!fs.existsSync(targetCompDir)) {
  fs.mkdirSync(targetCompDir, { recursive: true });
}

compFiles.forEach(f => {
  if (f.endsWith('.tsx') || f.endsWith('.ts')) {
    const raw = fs.readFileSync(path.join(compDir, f), 'utf8');
    const transformed = transformImports(raw, 'component');
    fs.writeFileSync(path.join(targetCompDir, f), transformed, 'utf8');
    console.log(`Updated components/trade-license/${f}`);
  }
});

// 6. Landing Page
const appContent = fs.readFileSync(path.join(src4, 'App.tsx'), 'utf8');
fs.writeFileSync(path.join(v2Src, 'pages/TradeLicenseLandingPage.tsx'), transformImports(appContent, 'page'), 'utf8');
console.log('Updated pages/TradeLicenseLandingPage.tsx');

console.log('=== Migration Script Finished Successfully ===');

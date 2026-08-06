import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper function to slugify keys matching servicesLandingData.ts logic
const slugify = (text) => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

// Target and Source Files
const PUBLIC_DIR = path.resolve(__dirname, '../public');
const SITEMAP_PATH = path.join(PUBLIC_DIR, 'sitemap.xml');
const SHEET_DATA_PATH = path.resolve(__dirname, '../src/servicesSheetData.json');

const BASE_URL = 'https://elawyersbd.com';

// 1. Core / Static Routes
const staticRoutes = [
  { path: '', changefreq: 'daily', priority: '1.0' },
  { path: 'services', changefreq: 'weekly', priority: '0.9' },
  { path: 'contact', changefreq: 'monthly', priority: '0.9' },
  { path: 'about-us', changefreq: 'monthly', priority: '0.7' },
  { path: 'our-team', changefreq: 'monthly', priority: '0.6' },
  { path: 'our-clients', changefreq: 'monthly', priority: '0.5' },
  { path: 'careers', changefreq: 'weekly', priority: '0.6' },
  { path: 'resources', changefreq: 'weekly', priority: '0.7' },
  { path: 'academy', changefreq: 'weekly', priority: '0.9' },
  
  // Service Directories
  { path: 'services/LegalServices', changefreq: 'weekly', priority: '0.85' },
  { path: 'services/TaxServices', changefreq: 'weekly', priority: '0.85' },
  { path: 'services/VATServices', changefreq: 'weekly', priority: '0.85' },
  { path: 'services/CorporateSupport', changefreq: 'weekly', priority: '0.85' },
  { path: 'services/FinanceAccounting', changefreq: 'weekly', priority: '0.85' },
  { path: 'services/HR_Payroll', changefreq: 'weekly', priority: '0.85' },
  { path: 'services/TrainingAcademy', changefreq: 'weekly', priority: '0.85' },

  // Tools
  { path: 'tools/business-setup', changefreq: 'weekly', priority: '0.8' },
  { path: 'tools/tax-rate', changefreq: 'weekly', priority: '0.8' },
  { path: 'tools/vat-rate', changefreq: 'weekly', priority: '0.8' },
  { path: 'tools/tax-rebate', changefreq: 'weekly', priority: '0.8' },
  { path: 'tools/tds-calc', changefreq: 'weekly', priority: '0.8' },
  { path: 'tools/payroll-calc', changefreq: 'weekly', priority: '0.8' },
  { path: 'tools/rjsc-deadline', changefreq: 'weekly', priority: '0.8' },
  { path: 'tools/tin-registration', changefreq: 'weekly', priority: '0.8' },
];

// 2. Academy Courses
const academyCourseSlugs = [
  'vat-training',
  'tax-course',
  'rjsc-program',
  'bar-council-prep',
  'practical-accounting',
  'ms-office',
];

// Generate XML Sitemap Content
async function generateSitemap() {
  console.log('Generating sitemap...');
  const dateStr = new Date().toISOString().split('T')[0];
  
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">`;

  // Write Static & Core Routes
  staticRoutes.forEach(({ path, changefreq, priority }) => {
    const url = path ? `${BASE_URL}/${path}` : `${BASE_URL}/`;
    xml += `
  <url>
    <loc>${url}</loc>
    <lastmod>${dateStr}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  });

  // Write Academy Courses
  academyCourseSlugs.forEach(slug => {
    xml += `
  <url>
    <loc>${BASE_URL}/academy/${slug}</loc>
    <lastmod>${dateStr}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`;
  });

  // Write Dynamic Services Pages from servicesSheetData.json
  try {
    if (fs.existsSync(SHEET_DATA_PATH)) {
      const sheetDataRaw = fs.readFileSync(SHEET_DATA_PATH, 'utf8');
      const sheetData = JSON.parse(sheetDataRaw);
      const serviceNames = Object.keys(sheetData);
      
      console.log(`Found ${serviceNames.length} dynamic services to write to sitemap.`);
      serviceNames.forEach(name => {
        const slug = slugify(name);
        xml += `
  <url>
    <loc>${BASE_URL}/service/${slug}</loc>
    <lastmod>${dateStr}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
      });
    } else {
      console.warn(`Warning: Sheet data file not found at ${SHEET_DATA_PATH}`);
    }
  } catch (err) {
    console.error('Error parsing sheet data for sitemap:', err);
  }

  xml += '\n</urlset>';

  // Write to public/sitemap.xml
  fs.writeFileSync(SITEMAP_PATH, xml, 'utf8');
  console.log(`Sitemap successfully written to ${SITEMAP_PATH}`);
}

generateSitemap();

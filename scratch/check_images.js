import { Jimp } from 'jimp';
import fs from 'fs';
import path from 'path';

async function run() {
  const dir = 'public/services_banners';
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.png'));
  console.log(`Found ${files.length} PNG files.`);
  if (files.length === 0) return;
  
  const firstFile = path.join(dir, files[0]);
  const image = await Jimp.read(firstFile);
  console.log(`File: ${files[0]}`);
  console.log(`Width: ${image.width}`);
  console.log(`Height: ${image.height}`);
  console.log(`Size: ${(fs.statSync(firstFile).size / 1024 / 1024).toFixed(2)} MB`);
}

run().catch(console.error);

import { Jimp } from 'jimp';
import fs from 'fs';
import path from 'path';

async function compressAll() {
  const dir = 'public/services_banners';
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.png'));
  console.log(`Starting compression for ${files.length} files...`);

  let totalOriginalSize = 0;
  let totalCompressedSize = 0;

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const filepath = path.join(dir, file);
    
    const origStats = fs.statSync(filepath);
    totalOriginalSize += origStats.size;

    try {
      const image = await Jimp.read(filepath);
      
      // Scale down to max 600x600 using Jimp v1's w and h parameters
      if (image.width > 600 || image.height > 600) {
        image.resize({ w: 600, h: 600 });
      }
      
      // Write the compressed file back
      await image.write(filepath);
      
      const compStats = fs.statSync(filepath);
      totalCompressedSize += compStats.size;

      console.log(`[${i+1}/${files.length}] Compressed ${file}: ${(origStats.size / 1024 / 1024).toFixed(2)}MB -> ${(compStats.size / 1024).toFixed(0)}KB`);
    } catch (err) {
      console.error(`Failed to compress ${file}:`, err);
    }
  }

  console.log(`Compression complete.`);
  console.log(`Original total size: ${(totalOriginalSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Compressed total size: ${(totalCompressedSize / 1024 / 1024).toFixed(2)} MB`);
}

compressAll().catch(console.error);

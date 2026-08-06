const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3050;

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

const bannersDir = path.join(__dirname, '../services_banners');
if (!fs.existsSync(bannersDir)) {
  fs.mkdirSync(bannersDir, { recursive: true });
}

const brainDir = 'C:/Users/Ekram/.gemini/antigravity-ide/brain/8a88b303-719d-49b6-865b-f9887818304b';
app.use('/scratch', express.static(__dirname));
app.use('/photos', express.static(path.join(brainDir, 'scratch/photos')));
app.use('/media', express.static(brainDir));
app.use('/workspace', express.static(path.join(__dirname, '..'))); // Serves the workspace root

app.post('/save-image', (req, res) => {
  const { name, data } = req.body;
  if (!name || !data) {
    return res.status(400).json({ error: 'Missing name or data' });
  }

  try {
    const base64Data = data.replace(/^data:image\/png;base64,/, "");
    
    // Save sample banner directly to the brain directory
    let filePath;
    if (name === 'sample_banner') {
      filePath = path.join(brainDir, 'sample_banner.png');
    } else {
      filePath = path.join(bannersDir, `${name}.png`);
    }
    
    fs.writeFileSync(filePath, base64Data, 'base64');
    console.log(`Saved: ${name}.png to ${filePath}`);
    res.json({ success: true });
  } catch (err) {
    console.error(`Error saving ${name}:`, err.message);
    res.status(500).json({ error: err.message });
  }
});

app.post('/complete', (req, res) => {
  console.log("Image generation pipeline completed successfully!");
  res.json({ success: true });
  setTimeout(() => {
    process.exit(0);
  }, 1000);
});

app.listen(PORT, () => {
  console.log(`Local Image Generator Server running on http://localhost:${PORT}`);
});

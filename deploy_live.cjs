const fs = require('fs');
const path = require('path');
const https = require('https');
const crypto = require('crypto');
const zlib = require('zlib');

const tokenConfig = JSON.parse(fs.readFileSync('C:\\Users\\ekramul haque\\.config\\configstore\\firebase-tools.json', 'utf8'));
const refreshToken = tokenConfig.tokens.refresh_token;

function request(url, options = {}, data = null) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(url);
    const opts = {
      hostname: parsed.hostname,
      port: parsed.port || 443,
      path: parsed.pathname + parsed.search,
      method: options.method || 'GET',
      headers: options.headers || {}
    };

    const req = https.request(opts, (res) => {
      let body = [];
      res.on('data', chunk => body.push(chunk));
      res.on('end', () => {
        const fullBody = Buffer.concat(body);
        let parsedBody;
        try {
          parsedBody = JSON.parse(fullBody.toString('utf8'));
        } catch {
          parsedBody = fullBody.toString('utf8');
        }
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(parsedBody);
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${typeof parsedBody === 'string' ? parsedBody : JSON.stringify(parsedBody)}`));
        }
      });
    });

    req.on('error', reject);
    if (data) {
      req.write(data);
    }
    req.end();
  });
}

async function getAccessToken() {
  const postData = new URLSearchParams({
    client_id: '563584335869-fgrhgmd47bqnekij5i8b5pr03ho849e6.apps.googleusercontent.com',
    client_secret: 'j9iVZfS8kkCEFUPaAeJV0sAi',
    refresh_token: refreshToken,
    grant_type: 'refresh_token'
  }).toString();

  const res = await request('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Content-Length': Buffer.byteLength(postData)
    }
  }, postData);

  return res.access_token;
}

function getFiles(dir, baseDir = dir) {
  let files = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(getFiles(fullPath, baseDir));
    } else {
      const relPath = '/' + path.relative(baseDir, fullPath).replace(/\\/g, '/');
      const rawContent = fs.readFileSync(fullPath);
      const gzippedContent = zlib.gzipSync(rawContent, { level: 9 });
      const hash = crypto.createHash('sha256').update(gzippedContent).digest('hex');
      files.push({ relPath, fullPath, hash, content: gzippedContent });
    }
  }
  return files;
}

async function deployFirestoreRules(accessToken, projectId) {
  console.log(`🛡️ Deploying Cloud Firestore Security Rules for ${projectId}...`);
  if (!fs.existsSync(path.resolve(__dirname, 'firestore.rules'))) {
    console.log('No firestore.rules file found, skipping.');
    return;
  }
  const rulesContent = fs.readFileSync(path.resolve(__dirname, 'firestore.rules'), 'utf8');
  
  const rulesetRes = await request(`https://firebaserules.googleapis.com/v1/projects/${projectId}/rulesets`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    }
  }, JSON.stringify({
    source: {
      files: [
        {
          name: 'firestore.rules',
          content: rulesContent
        }
      ]
    }
  }));

  const rulesetName = rulesetRes.name;
  console.log(`✅ Ruleset created: ${rulesetName}`);

  await request(`https://firebaserules.googleapis.com/v1/projects/${projectId}/releases/cloud.firestore`, {
    method: 'PATCH',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    }
  }, JSON.stringify({
    release: {
      name: `projects/${projectId}/releases/cloud.firestore`,
      rulesetName: rulesetName
    }
  }));

  console.log('✅ Firestore Security Rules successfully released live!\n');
}

function convertFirebaseConfig(fbJsonHosting) {
  const config = {
    cleanUrls: fbJsonHosting.cleanUrls || false,
    trailingSlashBehavior: fbJsonHosting.trailingSlash ? 'ADD' : 'REMOVE'
  };

  if (fbJsonHosting.headers) {
    config.headers = fbJsonHosting.headers.map(h => ({
      glob: h.source,
      headers: Object.fromEntries(h.headers.map(item => [item.key, item.value]))
    }));
  }

  if (fbJsonHosting.redirects) {
    config.redirects = fbJsonHosting.redirects.map(r => ({
      glob: r.source,
      statusCode: r.type || 301,
      location: r.destination
    }));
  }

  if (fbJsonHosting.rewrites) {
    config.rewrites = fbJsonHosting.rewrites.map(rw => {
      if (rw.destination) {
        return { glob: rw.source, path: rw.destination };
      }
      if (rw.function) {
        return { glob: rw.source, function: rw.function };
      }
      return rw;
    });
  }

  return config;
}

async function deployHosting(accessToken, site, projectId) {
  const distDir = path.resolve(__dirname, 'dist');
  const files = getFiles(distDir);
  console.log(`📦 Found ${files.length} static assets in dist/ to deploy to site "${site}".`);

  let fbHostingConfig = {};
  if (fs.existsSync(path.resolve(__dirname, 'firebase.json'))) {
    const fbJson = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'firebase.json'), 'utf8'));
    fbHostingConfig = convertFirebaseConfig(fbJson.hosting || {});
  }

  // 1. Create a new Hosting Version
  console.log(`🚀 Creating new Firebase Hosting version for site: ${site}...`);
  const createVersionUrl = `https://firebasehosting.googleapis.com/v1beta1/sites/${site}/versions`;
  const version = await request(createVersionUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    }
  }, JSON.stringify({
    config: fbHostingConfig
  }));

  const versionName = version.name;
  console.log(`✅ Created version: ${versionName}`);

  // 2. Populate Files
  const fileHashMap = {};
  for (const f of files) {
    fileHashMap[f.relPath] = f.hash;
  }

  console.log('📤 Populating file hashes in version...');
  const populateUrl = `https://firebasehosting.googleapis.com/v1beta1/${versionName}:populateFiles`;
  const populateRes = await request(populateUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    }
  }, JSON.stringify({ files: fileHashMap }));

  const requiredHashes = populateRes.uploadRequiredHashes || [];
  console.log(`ℹ️ Files required to upload: ${requiredHashes.length} / ${files.length}`);

  // 3. Upload missing files
  if (requiredHashes.length > 0) {
    const uploadUrl = populateRes.uploadUrl;
    for (const hash of requiredHashes) {
      const file = files.find(f => f.hash === hash);
      console.log(`  ⬆️ Uploading ${file.relPath} (gzipped)...`);
      await request(`${uploadUrl}/${hash}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/octet-stream',
          'Content-Length': file.content.length
        }
      }, file.content);
    }
  }

  // 4. Finalize Version Status to FINALIZED
  console.log('🔒 Finalizing version status...');
  await request(`https://firebasehosting.googleapis.com/v1beta1/${versionName}?update_mask=status`, {
    method: 'PATCH',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    }
  }, JSON.stringify({ status: 'FINALIZED' }));

  // 5. Release the Version
  console.log('🚀 Releasing version to LIVE production channel...');
  const releaseUrl = `https://firebasehosting.googleapis.com/v1beta1/sites/${site}/releases?versionName=${encodeURIComponent(versionName)}`;
  await request(releaseUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    }
  });

  console.log('\n🎉 ================================================');
  console.log('🎉 LIVE DEPLOYMENT COMPLETE & SUCCESSFUL!');
  console.log('🌐 Live Production URLs:');
  console.log(`👉 https://${site}.web.app`);
  console.log(`👉 https://${site}.firebaseapp.com`);
  console.log(`👉 https://elawyersbd.com`);
  console.log('🎉 ================================================\n');
}

async function main() {
  console.log('🔄 Authenticating with Google Cloud Firebase API...');
  const accessToken = await getAccessToken();
  console.log('✅ Authentication successful!\n');

  let projectId = 'elawyers-portal-v2';
  if (fs.existsSync(path.resolve(__dirname, '.firebaserc'))) {
    const rc = JSON.parse(fs.readFileSync(path.resolve(__dirname, '.firebaserc'), 'utf8'));
    if (rc.projects && rc.projects.default) {
      projectId = rc.projects.default;
    }
  }

  // Deploy Firestore security rules
  try {
    await deployFirestoreRules(accessToken, projectId);
  } catch (err) {
    console.warn('⚠️ Firestore rules deployment notice:', err.message);
  }

  // Deploy Hosting
  await deployHosting(accessToken, projectId, projectId);
}

main().catch(err => {
  console.error('❌ Deployment error:', err);
  process.exit(1);
});

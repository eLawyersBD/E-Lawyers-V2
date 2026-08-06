/**
 * sync_to_firestore.mjs
 * Reads ALL custom posts from localStorage via the local dev app
 * by calling the local server's data endpoint, then pushes them
 * to Firestore so the live site shows them.
 * 
 * Usage: node scratch/sync_to_firestore.mjs
 */

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, setDoc, doc } from 'firebase/firestore';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const firebaseConfig = {
  apiKey: "AIzaSyDclFMqCUpCSV6Tu17s7r0LtMQHQ80fL2g",
  authDomain: "blogelawyersbd.firebaseapp.com",
  projectId: "blogelawyersbd",
  storageBucket: "blogelawyersbd.firebasestorage.app",
  messagingSenderId: "990590067751",
  appId: "1:990590067751:web:e7dc9e99b6eb613ec0da02",
  measurementId: "G-93ZZ1ZG57L"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Read custom posts saved to localStorage by reading localStorage file
// Since we can't access browser localStorage directly from Node,
// we read the local server's custom_blog_posts from the data endpoint
async function getLocalCustomPosts() {
  try {
    const res = await fetch('http://localhost:3005/api/admin/get-posts', {
      headers: { 'x-admin-id': 'ekram', 'x-admin-pass': '123456' }
    });
    if (res.ok) {
      const data = await res.json();
      return data.posts || [];
    }
  } catch (e) {
    // API endpoint may not exist - that's ok, we'll use data.ts
  }
  return [];
}

async function main() {
  console.log("=== Firestore Sync Tool ===\n");

  // Step 1: Get existing Firestore posts
  console.log("Fetching existing Firestore posts...");
  const existingSnap = await getDocs(collection(db, "quickBlogPosts"));
  const existingIds = new Set(existingSnap.docs.map(d => String(d.data().id)));
  console.log(`Existing Firestore posts: ${existingSnap.size}\n`);

  // Step 2: Try to fetch custom posts from local server
  const localPosts = await getLocalCustomPosts();
  
  if (localPosts.length > 0) {
    console.log(`Found ${localPosts.length} custom posts from local server.`);
    let synced = 0;
    for (const post of localPosts) {
      if (post.status !== 'Published') {
        console.log(`  SKIP (not published): "${post.title}"`);
        continue;
      }
      const docId = String(post.id);
      await setDoc(doc(db, "quickBlogPosts", docId), {
        ...post,
        status: "Published"
      });
      console.log(`  ✅ Synced: "${post.title}"`);
      synced++;
    }
    console.log(`\nSynced ${synced} new posts to Firestore.`);
  } else {
    console.log("Local server API not available. Checking data.ts for new posts...");
    
    // Step 3: Parse data.ts to find recently added posts
    const dataPath = path.join(__dirname, '..', 'src', 'data.ts');
    const content = fs.readFileSync(dataPath, 'utf-8');
    
    // Find all post IDs in data.ts
    const idMatches = [...content.matchAll(/\bid\s*:\s*(\d+)/g)];
    const staticIds = idMatches.map(m => m[1]);
    
    console.log(`\nStatic posts in data.ts: ${staticIds.length}`);
    console.log(`Posts already in Firestore: ${existingIds.size}`);
    
    // Find IDs in data.ts but NOT yet in Firestore (override posts)
    const newStaticIds = staticIds.filter(id => !existingIds.has(id));
    
    if (newStaticIds.length === 0) {
      console.log("\n✅ All static posts are already reflected in Firestore.");
      console.log("   The live site already has all posts from data.ts via the built bundle.");
    } else {
      console.log(`\n⚠️  ${newStaticIds.length} static post IDs not yet in Firestore override: [${newStaticIds.join(', ')}]`);
      console.log("   These are static posts — they're already in the built bundle (no Firestore sync needed).");
    }
    
    console.log("\n📋 Current Firestore posts:");
    existingSnap.docs.forEach(d => {
      const data = d.data();
      console.log(`  [${d.id}] "${data.title}" — ${data.status}`);
    });
  }

  console.log("\n✅ Sync complete!");
  process.exit(0);
}

main().catch(e => {
  console.error("Error:", e.message);
  process.exit(1);
});

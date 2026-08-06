import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, deleteDoc, doc } from 'firebase/firestore';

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

async function deletePost() {
  console.log("Fetching all posts from Firestore quickBlogPosts...\n");
  const colRef = collection(db, "quickBlogPosts");
  const snapshot = await getDocs(colRef);

  if (snapshot.empty) {
    console.log("No posts found in Firestore at all.");
    process.exit(0);
  }

  console.log(`Total posts in Firestore: ${snapshot.size}\n`);
  
  let found = false;
  for (const docSnap of snapshot.docs) {
    const data = docSnap.data();
    const title = data.title || "(no title)";
    console.log(`  [${docSnap.id}] "${title}"`);

    if (title.includes("FY 2026-27") || title.includes("Key Investment Areas")) {
      console.log(`\n>>> MATCH FOUND! Deleting doc ID: ${docSnap.id}`);
      await deleteDoc(doc(db, "quickBlogPosts", docSnap.id));
      console.log(`✅ Successfully deleted: "${title}"`);
      found = true;
    }
  }

  if (!found) {
    console.log("\n⚠️  Post not found by title in Firestore.");
    console.log("It may be a static post in data.ts — check data.ts for the entry.");
  }

  process.exit(0);
}

deletePost().catch(e => {
  console.error("Error:", e.message);
  process.exit(1);
});

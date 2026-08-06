import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDlE1SIKf8GuaYvAnd7lz1EnNEuggRwxzA",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "ekram-erp.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "ekram-erp",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "ekram-erp.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "1098926364632",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:1098926364632:web:73126179b5b1d59c7044ad",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;

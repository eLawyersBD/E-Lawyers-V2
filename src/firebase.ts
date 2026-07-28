// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDlE1SIKf8GuaYvAnd7lz1EnNEuggRwxzA",
  authDomain: "ekram-erp.firebaseapp.com",
  projectId: "ekram-erp",
  storageBucket: "ekram-erp.firebasestorage.app",
  messagingSenderId: "1098926364632",
  appId: "1:1098926364632:web:99dc00faa6a395b57044ad"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;

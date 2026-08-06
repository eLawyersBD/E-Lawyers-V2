// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDclFMqCUpCSV6Tu17s7r0LtMQHQ80fL2g",
  authDomain: "blogelawyersbd.firebaseapp.com",
  projectId: "blogelawyersbd",
  storageBucket: "blogelawyersbd.firebasestorage.app",
  messagingSenderId: "990590067751",
  appId: "1:990590067751:web:e7dc9e99b6eb613ec0da02",
  measurementId: "G-93ZZ1ZG57L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics only in client-side/browser environment
let analytics = null;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

// Initialize Firestore
const db = getFirestore(app);

export { app, analytics, db };

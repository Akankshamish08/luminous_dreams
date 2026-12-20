import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDemoKeyLuminousDreams2026",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "luminous-dreams.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "luminous-dreams-lux",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "luminous-dreams-lux.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "789123456789",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:789123456789:web:987654321fedcba",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-LUMINOUS99"
};

let app;
let auth;
let db;
let storage;
let isFirebaseConnected = false;

try {
  app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
  isFirebaseConnected = Boolean(
    firebaseConfig.apiKey && 
    !firebaseConfig.apiKey.includes('your_api_key') &&
    !firebaseConfig.apiKey.includes('AIzaSyDemoKey')
  );
} catch (error) {
  console.warn("Firebase initialization notice:", error.message);
  isFirebaseConnected = false;
}

export { app, auth, db, storage, isFirebaseConnected };


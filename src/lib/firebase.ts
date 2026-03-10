import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCs3vRSOkSdiPbUh_Ohbq5emljc_tXBsTY",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "canteen-fef1d.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "canteen-fef1d",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "canteen-fef1d.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "352108256722",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:352108256722:web:cf5d2d92e6ebd0d1d2fc0b",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-0MSMW2T7B1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;

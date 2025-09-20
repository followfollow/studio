
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "mockAPIKey",
  authDomain: "chip-run-432815.firebaseapp.com",
  projectId: "chip-run-432815",
  storageBucket: "chip-run-432815.appspot.com",
  messagingSenderId: "1009949826330",
  appId: "1:1009949826330:web:12a34b567c890d12e3456f",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { db };

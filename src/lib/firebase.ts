
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY", // Replace with your actual Web API Key
  authDomain: "studio-9307328359-5ab2f.firebaseapp.com",
  projectId: "studio-9307328359-5ab2f",
  storageBucket: "studio-9307328359-5ab2f.appspot.com",
  messagingSenderId: "7528623509",
  appId: "1:7528623509:web:GENERATED_APP_ID", // This may need to be generated in your Firebase console
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { db };

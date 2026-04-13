import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCa0m6nkb-_Z57tRhyvH0V3YC2p3J8_lIg",
  authDomain: "megan-cbd6c.firebaseapp.com",
  databaseURL: "https://megan-cbd6c-default-rtdb.firebaseio.com",
  projectId: "megan-cbd6c",
  storageBucket: "megan-cbd6c.firebasestorage.app",
  messagingSenderId: "764662188306",
  appId: "1:764662188306:web:c25ed11ed9735e9a500bcb",
  measurementId: "G-6NDGMQR8HC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Analytics can only be initialized on supported environments
const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
export const db = getDatabase(app);

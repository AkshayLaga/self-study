// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, FacebookAuthProvider } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyCboXRmUN_BaG4GmGOY6i6CtKSIrhF_DWk",
  authDomain: "test-app-77c94.firebaseapp.com",
  projectId: "test-app-77c94",
  storageBucket: "test-app-77c94.firebasestorage.app",
  messagingSenderId: "449043363172",
  appId: "1:449043363172:web:ce300e4c728ecdc68c7671",
  measurementId: "G-SEK9X3XNF0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new FacebookAuthProvider();
export {auth, provider};
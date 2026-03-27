// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAN92yxr4qn5hjy0ooaPEeTaDoXWiGUGmg",
  authDomain: "customer-complaint-analyzer.firebaseapp.com",
  projectId: "customer-complaint-analyzer",
  storageBucket: "customer-complaint-analyzer.firebasestorage.app",
  messagingSenderId: "732363953426",
  appId: "1:732363953426:web:3ea28fd8e6806daac54fcb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

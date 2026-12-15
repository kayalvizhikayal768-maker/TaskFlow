import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBIlBSDKOo1aXI_beC80eFCaHpGqnbVYiM",
  authDomain: "taskflow-c840b.firebaseapp.com",
  projectId: "taskflow-c840b",
  storageBucket: "taskflow-c840b.firebasestorage.app",
  messagingSenderId: "312685390932",
  appId: "1:312685390932:web:e6846a5c24c3a88e8991c1"
};
  // Paste your complete Firebase configuration here


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
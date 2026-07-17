// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD9WKTo1nHQwr0kqKwkUKPYoCRnxCawAf0",
  authDomain: "learnbasics-4a599.firebaseapp.com",
  projectId: "learnbasics-4a599",
  storageBucket: "learnbasics-4a599.firebasestorage.app",
  messagingSenderId: "165566707913",
  appId: "1:165566707913:web:c561d436b28c49bee03518",
  measurementId: "G-VM1EZVBBDK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
export default auth
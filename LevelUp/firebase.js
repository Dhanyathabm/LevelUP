// Firebase SDK imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

const firebaseConfig = {
  apiKey: "AIzaSyCzt2cMkJxiYowwyluRO2atgrzfMt3azU4",
  authDomain: "levelup-ad927.firebaseapp.com",
  projectId: "levelup-ad927",
  storageBucket: "levelup-ad927.firebasestorage.app",
  messagingSenderId: "271685513977",
  appId: "1:271685513977:web:b935968293c00fab866828"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

console.log("Firebase Connected Successfully");
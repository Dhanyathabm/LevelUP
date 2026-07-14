import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCzt2cMkJxiYowwyluRO2atgrzfMt3azU4",
  authDomain: "levelup-ad927.firebaseapp.com",
  projectId: "levelup-ad927",
  storageBucket: "levelup-ad927.firebasestorage.app",
  messagingSenderId: "271685513977",
  appId: "1:271685513977:web:b935968293c00fab866828"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

// MAKE FIREBASE GLOBAL

window.auth = auth;

window.createUserWithEmailAndPassword =
createUserWithEmailAndPassword;

window.signInWithEmailAndPassword =
signInWithEmailAndPassword;

console.log("Firebase Connected Successfully");
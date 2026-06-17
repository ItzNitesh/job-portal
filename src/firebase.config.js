// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import (getFirestore) from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA8AoZebBBpVwAcnQ4Jpo9caL7k0X_tIRQ",
  authDomain: "online-job-portal-caf66.firebaseapp.com",
  projectId: "online-job-portal-caf66",
  storageBucket: "online-job-portal-caf66.firebasestorage.app",
  messagingSenderId: "537100101507",
  appId: "1:537100101507:web:5030abf8a5b6cc28d4f8b6",
  measurementId: "G-ZNHRYQTNEW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const db = getFirestore(app);

export{db};
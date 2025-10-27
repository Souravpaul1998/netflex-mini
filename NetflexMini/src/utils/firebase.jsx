// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth,  } from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCbItMgYdr6DDoxh7jhmOXJrX2_l-WGa54",
  authDomain: "netflexmini.firebaseapp.com",
  projectId: "netflexmini",
  storageBucket: "netflexmini.firebasestorage.app",
  messagingSenderId: "821212220735",
  appId: "1:821212220735:web:a6b67a8245207b5b9cd78a",
  measurementId: "G-1XJK0RRN3L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();
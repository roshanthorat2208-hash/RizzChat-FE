// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBek_ai3X3AzgBJOrDqTIs_sOYxjXZoY_4",
  authDomain: "auth-220806.firebaseapp.com",
  projectId: "auth-220806",
  storageBucket: "auth-220806.firebasestorage.app",
  messagingSenderId: "998898974071",
  appId: "1:998898974071:web:4257494dfa4c44bb7ff572",
  measurementId: "G-H1H55FZ7FJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;
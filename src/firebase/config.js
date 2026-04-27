// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB61HW48AvLHBUAqHAk_7iOIkH27YdToss",
  authDomain: "miniblog-bb4fa.firebaseapp.com",
  projectId: "miniblog-bb4fa",
  storageBucket: "miniblog-bb4fa.firebasestorage.app",
  messagingSenderId: "105548376063",
  appId: "1:105548376063:web:6725c8f24bf4b3c7cda9ca",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };

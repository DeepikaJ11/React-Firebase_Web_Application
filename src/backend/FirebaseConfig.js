// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCcfi_ujOg3VOzRb5KXUsFhm5qc0GHlQYE",
  authDomain: "innovators-hub-music-3e2f9.firebaseapp.com",
  projectId: "innovators-hub-music-3e2f9",
  storageBucket: "innovators-hub-music-3e2f9.firebasestorage.app",
  messagingSenderId: "357010393089",
  appId: "1:357010393089:web:ac5535473ec4a416dd9800"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
export const __AUTH=getAuth(firebaseApp)
export const __DB=getFirestore(firebaseApp)
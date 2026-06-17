// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "mern-69bc8.firebaseapp.com",
  projectId: "mern-69bc8",
  storageBucket: "mern-69bc8.appspot.com",
  messagingSenderId: "283317830582",
  appId: "1:283317830582:web:d9db4adf9b9a62300c7717"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getFirestore} from 'firebase/firestore';
import {getAuth}  from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration

const firebaseConfig = {
  apiKey: "AIzaSyAnvIJzMy4eJVQcvIv1jJblQvsOyxwB1tI",
  authDomain: "e-commerce-42d10.firebaseapp.com",
  projectId: "e-commerce-42d10",
  storageBucket: "e-commerce-42d10.firebasestorage.app",
  messagingSenderId: "686075639179",
  appId: "1:686075639179:web:a1a9c2471a11c9593a6b8e",
  measurementId: "G-0YKP13LEN7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const fireDB = getFirestore(app)
const auth = getAuth(app)

export {fireDB,auth}
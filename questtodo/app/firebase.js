// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDodM9-qzhYvljlalqsH4TIb6msbUYhBkE",
  authDomain: "questtodo-17a28.firebaseapp.com",
  projectId: "questtodo-17a28",
  storageBucket: "questtodo-17a28.firebasestorage.app",
  messagingSenderId: "1082180196211",
  appId: "1:1082180196211:web:f558d36e4d60ecf5999706"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app)

export {db}
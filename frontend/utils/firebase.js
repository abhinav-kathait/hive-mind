// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "cortexdemo-3aa89.firebaseapp.com",
  projectId: "cortexdemo-3aa89",
  storageBucket: "cortexdemo-3aa89.firebasestorage.app",
  messagingSenderId: "398080556016",
  appId: "1:398080556016:web:dd74ed937aa8e569243b35"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const auth=getAuth(app)
export const googleProvider=new GoogleAuthProvider()
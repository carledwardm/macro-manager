import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, onAuthStateChanged } from "firebase/auth";
import type { User } from "firebase/auth";
import { writable } from 'svelte/store';

const firebaseConfig = {
  apiKey: "AIzaSyDkh_tVjsq36txI-fJvakGQXGvsfRSuBjc",
  authDomain: "macro-manager-e7dc0.firebaseapp.com",
  projectId: "macro-manager-e7dc0",
  storageBucket: "macro-manager-e7dc0.firebasestorage.app",
  messagingSenderId: "1092504243186",
  appId: "1:1092504243186:web:e9499c654c12b9c17cb96b",
  measurementId: "G-YGCHWMW20P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const user = writable<User | null>(null);
export const isAuthenticated = writable<boolean | null>(null);
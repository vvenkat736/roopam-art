
// This file is now the single source of truth for Firebase initialization.
import { getApp, getApps, initializeApp, type FirebaseOptions } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyCofTUzhFGXG5pRwLfGnCsN1ySAEg9tuGM",
  authDomain: "gambroosden.firebaseapp.com",
  projectId: "gambroosden",
  storageBucket: "gambroosden.firebasestorage.app",
  messagingSenderId: "83683764671",
  appId: "1:83683764671:web:00fda124597a0977ab990a",
  measurementId: "G-557SM104BJ"
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };

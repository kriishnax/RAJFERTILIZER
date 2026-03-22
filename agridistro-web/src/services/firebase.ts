import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getFunctions } from 'firebase/functions';

const firebaseConfig = {
  apiKey:            "AIzaSyBR3HNvVVreEFNBR0Y0uyJW4Ceo_D68nx8",
  authDomain:        "agridistro-prod.firebaseapp.com",
  projectId:         "agridistro-prod",
  storageBucket:     "agridistro-prod.firebasestorage.app",
  messagingSenderId: "580455115726",
  appId:             "1:580455115726:web:92499359edc9a0aae9599f",
};

// Prevent re-initialization on hot reload
const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApps()[0];

export const auth      = getAuth(app);
export const db        = getFirestore(app);
export const functions = getFunctions(app, 'asia-south1');
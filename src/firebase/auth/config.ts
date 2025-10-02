
'use client';
import { 
  getAuth, 
  browserLocalPersistence, 
  setPersistence,
  type Auth
} from 'firebase/auth';
import type { FirebaseApp } from 'firebase/app';

let authInstance: Auth | null = null;

export function getAuthInstance(app: FirebaseApp): Auth {
  if (!authInstance) {
    const auth = getAuth(app);
    // This is the key change to ensure the session persists.
    setPersistence(auth, browserLocalPersistence);
    authInstance = auth;
  }
  return authInstance;
}

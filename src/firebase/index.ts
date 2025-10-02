
'use client';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

import { useCollection } from './firestore/use-collection';
import { useDoc } from './firestore/use-doc';
import {
  FirebaseProvider,
  useAuth,
  useFirestore,
  useFirebase,
  useMemoFirebase,
} from './provider';
import { FirebaseClientProvider } from './client-provider';
import { app, getDb, getFirebaseAuth } from './config';
import { useUser } from './auth/use-user';


// This is a barrel file. It's a single file that exports all the other
// files in this directory. This is useful for keeping imports clean.
// Instead of having to import from multiple files, you can just import
// from this one file.

// We export the initialized instances directly for use in server actions
// and other server-side code.
export const db = getDb();
export const firebaseAuth = getFirebaseAuth();
export { app };


export function initializeFirebase(firebaseConfig: any) {
  const app =
    getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  return { app, auth, db };
}

export {
  FirebaseProvider,
  FirebaseClientProvider,
  useCollection,
  useDoc,
  useFirebase,
  useAuth,
  useFirestore,
  useMemoFirebase,
  useUser
};

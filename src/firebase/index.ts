
'use client';

// This is a barrel file for client-side Firebase hooks and providers.
// Server-side code should import directly from firebase/config.ts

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
import { useUser } from './auth/use-user';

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

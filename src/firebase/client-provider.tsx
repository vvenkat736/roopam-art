
'use client';

import { app, getDb, getFirebaseAuth } from './config';
import { FirebaseProvider } from './provider';

// This provider is intended to be used in a client-side only environment.
// It will initialize Firebase on the client and provide it to the rest of the app.
// This is useful for avoiding server-side rendering issues with Firebase.
export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FirebaseProvider app={app} auth={getFirebaseAuth()} db={getDb()}>
      {children}
    </FirebaseProvider>
  );
}

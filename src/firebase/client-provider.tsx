'use client';

import { app, db } from './config';
import { getAuthInstance } from './auth/config';
import { FirebaseProvider } from './provider';

// This provider is intended to be used in a client-side only environment.
// It will initialize Firebase on the client and provide it to the rest of the app.
// This is useful for avoiding server-side rendering issues with Firebase.
export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const auth = getAuthInstance(app);
  return (
    <FirebaseProvider app={app} auth={auth} db={db}>
      {children}
    </FirebaseProvider>
  );
}

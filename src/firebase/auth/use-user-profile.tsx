
'use client';

import { useDoc } from '../firestore/use-doc';
import { useFirebase } from '../provider';

// A hook to fetch the user's profile from Firestore
export function useUserProfile() {
  const { user, loading: userLoading } = useFirebase();

  const path = user ? `users/${user.uid}` : null;
  
  // We disable the hook if there is no user
  // by passing a null path. The useDoc hook will handle this.
  const { data, loading: profileLoading, error } = useDoc<any>(path);

  return {
    profile: data,
    loading: userLoading || profileLoading,
    error,
  };
}

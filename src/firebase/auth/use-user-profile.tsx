'use client';

import { useDoc } from '../firestore/use-doc';
import { useUser } from '../provider';

// A hook to fetch the user's profile from Firestore
export function useUserProfile() {
  const user = useUser();
  // We use the user object from the central provider.
  const userLoading = useUser() === undefined;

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

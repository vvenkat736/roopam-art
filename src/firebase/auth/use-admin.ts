'use client';

import { useUserProfile } from './use-user-profile';

export function useAdmin() {
  const { profile, loading, error } = useUserProfile();

  // If the user profile is loading, or there's an error,
  // we can't determine admin status.
  if (loading || error) {
    return { isAdmin: false, loading };
  }

  // Check if the profile exists and if the isAdmin flag is true.
  const isAdmin = !!profile && profile.isAdmin === true;

  return { isAdmin, loading: false };
}

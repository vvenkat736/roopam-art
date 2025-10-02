
'use client';

import { useUserProfile } from './use-user-profile';

export function useAdmin() {
  const { profile, loading, error } = useUserProfile();

  const isAdmin = !!profile && profile.isAdmin === true;

  return { isAdmin, loading };
}

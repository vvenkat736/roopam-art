"use client";

import { useUserProfile } from './use-user-profile';

export function useAdmin() {
  const { profile, loading: profileLoading, error: profileError } = useUserProfile();

  const isAdmin = !profileLoading && !profileError && !!profile && profile.roles?.includes('admin');
  const loading = profileLoading;
  
  return { isAdmin, loading };
}

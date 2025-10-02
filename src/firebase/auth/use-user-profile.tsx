"use client";

import { useFirebase, useDoc } from '@/firebase';
import type { UserProfile } from './types';

export function useUserProfile() {
  const { user, loading: userLoading } = useFirebase();
  const userPath = user ? `users/${user.uid}` : null;
  const { data: profile, loading: profileLoading, error } = useDoc<UserProfile>(userPath);

  return {
    profile,
    loading: userLoading || profileLoading,
    error,
  };
}

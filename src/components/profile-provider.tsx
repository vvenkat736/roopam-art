'use client';

import React, { createContext, useContext } from 'react';
import type { ProfileData } from '@/lib/types';
import { profile as initialProfile } from '@/lib/data';

interface ProfileContextType {
  profile: ProfileData;
  loading: boolean;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  // We now use the static profile data directly.
  const profile = initialProfile;
  const loading = false;

  return (
    <ProfileContext.Provider value={{ profile, loading }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
}

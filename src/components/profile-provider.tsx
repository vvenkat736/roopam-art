
'use client';

import React, { createContext, useContext } from 'react';
import type { ProfileData } from '@/lib/types';
import { profile as staticProfile } from '@/lib/data';


interface ProfileContextType {
  profile: ProfileData | null;
  loading: boolean;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  // Since profile data is now static, we can provide it directly.
  // The 'loading' state is set to false as data is available immediately.
  const value = {
    profile: staticProfile,
    loading: false,
  };

  return (
    <ProfileContext.Provider value={value}>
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

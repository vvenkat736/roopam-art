'use client';

import React, { createContext, useContext } from 'react';
import { useDoc } from '@/firebase';
import type { ProfileData } from '@/lib/types';
import { profile as initialProfile } from '@/lib/data';

interface ProfileContextType {
  profile: ProfileData;
  loading: boolean;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const { data, loading } = useDoc<ProfileData>('site/profile');
  const profile = data || initialProfile;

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

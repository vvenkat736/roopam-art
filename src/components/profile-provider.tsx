
'use client';

import React, { createContext, useContext } from 'react';
import type { ProfileData } from '@/lib/types';
import { useDoc } from '@/firebase/firestore/use-doc';

interface ProfileContextType {
  profile: ProfileData | null;
  loading: boolean;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const { data: profile, loading } = useDoc<ProfileData>('site/profile');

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


'use client';

import React, { createContext, useContext, useState, useMemo } from 'react';

interface EditModeContextType {
  isEditing: boolean;
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
}

const EditModeContext = createContext<EditModeContextType | undefined>(undefined);

export function EditModeProvider({ children }: { children: React.ReactNode }) {
  const [isEditing, setIsEditing] = useState(false);

  const value = useMemo(() => ({ isEditing, setIsEditing }), [isEditing]);

  return (
    <EditModeContext.Provider value={value}>
      {children}
    </EditModeContext.Provider>
  );
}

export function useEditMode() {
  const context = useContext(EditModeContext);
  // This hook can be used in components that may or may not be inside the provider.
  // It's okay for it to return undefined if not in the provider.
  return context;
}

'use client';

import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useToast } from '@/hooks/use-toast';

// This is a client component that listens for Firestore permission errors
// and displays a toast notification to the user. In a production app,
// you might want to log these errors to a service like Sentry.
// For the purpose of this starter, we're just showing a toast.
export function FirebaseErrorListener() {
  const { toast } = useToast();

  useEffect(() => {
    const handlePermissionError = (error: FirestorePermissionError) => {
      console.error('Firestore Permission Error:', error.message, error.context);
      
      // In a real app, you might want to log this to a service like Sentry
      // For now, we'll just throw the error in development to see the overlay
      if (process.env.NODE_ENV === 'development') {
        // This will be caught by the Next.js error overlay
        throw error;
      } else {
        // In production, just show a generic toast
         toast({
            variant: 'destructive',
            title: 'Permission Denied',
            description: 'You do not have permission to perform this action.',
        });
      }
    };

    errorEmitter.on('permission-error', handlePermissionError);

    return () => {
      errorEmitter.off('permission-error', handlePermissionError);
    };
  }, [toast]);

  return null;
}

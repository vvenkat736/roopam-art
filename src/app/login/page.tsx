'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Icons } from '@/components/icons';
import { AuthForm } from '@/components/auth-form';

export default function LoginPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Link href="/" className="flex items-center gap-2">
            <Icons.logo className="h-12 w-12 text-primary" />
            <span className="text-2xl font-bold">Gambroos den</span>
          </Link>
        </div>
        
        {mounted && <AuthForm />}

        <p className="mt-8 text-center text-sm text-muted-foreground">
          <Link href="/" className="underline hover:text-primary">
            Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}

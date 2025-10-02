
'use client';

import { useState, useEffect } from 'react';
import { AuthForm } from "@/components/auth-form";
import { Icons } from "@/components/icons";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import Link from "next/link";
import { Skeleton } from '@/components/ui/skeleton';

const AuthFormSkeleton = () => (
    <div className="space-y-4 p-6">
      <div className="space-y-2">
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-10 w-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-10 w-full" />
      </div>
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-4 w-1/2 mx-auto" />
    </div>
)


export default function LoginPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <FirebaseClientProvider>
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div className="w-full max-w-md">
          <div className="mb-8 flex justify-center">
            <Link href="/" className="flex items-center gap-2">
              <Icons.logo className="h-10 w-10 text-primary" />
              <span className="text-2xl font-bold">Gambroos den</span>
            </Link>
          </div>
          {isClient ? <AuthForm /> : <AuthFormSkeleton />}
        </div>
      </div>
    </FirebaseClientProvider>
  );
}

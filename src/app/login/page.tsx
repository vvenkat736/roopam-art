
'use client';

import { Icons } from '@/components/icons';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

const AuthForm = dynamic(() => import('@/components/auth-form').then(mod => mod.AuthForm), {
  ssr: false,
  loading: () => (
      <div className="space-y-6">
        <div className="space-y-2">
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-10 w-full" />
        </div>
        <div className="space-y-2">
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-10 w-full" />
        </div>
        <Skeleton className="h-10 w-full" />
    </div>
  )
});


export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
            <Link href="/" className="flex items-center gap-2">
                <Icons.logo className="h-10 w-10 text-primary" />
                <span className="font-bold text-2xl text-foreground">Gambroos den</span>
            </Link>
        </div>
        <AuthForm />
      </div>
    </div>
  );
}

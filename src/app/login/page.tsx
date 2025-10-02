'use client';

import { AuthForm } from '@/components/auth-form';
import { Icons } from '@/components/icons';
import Link from 'next/link';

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

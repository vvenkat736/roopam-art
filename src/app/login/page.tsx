
import { AuthFormClient } from "@/components/auth-form-client";
import { Icons } from "@/components/icons";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import Link from "next/link";

export default function LoginPage() {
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
          <AuthFormClient />
        </div>
      </div>
    </FirebaseClientProvider>
  );
}


'use client';

// This component is deprecated and no longer needed.
// The AuthForm can now be used directly.
// We are keeping the file to avoid breaking imports, but it will be removed in a future cleanup.
import { AuthForm } from "./auth-form";

export function AuthFormClient() {
  return <AuthForm />;
}


"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { login, signup } from "@/lib/auth-actions";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { useAuth, useFirestore } from "@/firebase/provider";
import { doc, setDoc } from "firebase/firestore";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

const formSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters.",
  }),
});

// To create the admin user one time, change this to true
const allowSignup = true;
const ADMIN_EMAIL = "rangapriya@gambroosden.com";

export function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const db = useFirestore();
  const auth = useAuth();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function handleSignup(values: z.infer<typeof formSchema>) {
    setIsPending(true);
    try {
      if (!db || !auth) {
        throw new Error("Firebase is not initialized.");
      }

      // 1. Create the user in Firebase Auth via Server Action
      const authResult = await signup(values);

      // 2. Create the user document in Firestore from the client
      const userDocRef = doc(db, "users", authResult.uid);
      const isAdmin = authResult.email === ADMIN_EMAIL;
      const userData = {
        uid: authResult.uid,
        email: authResult.email,
        displayName: authResult.email,
        photoURL: "",
        isAdmin: isAdmin,
      };

      // Important: await this operation and add error handling
      await setDoc(userDocRef, userData).catch((serverError) => {
         const permissionError = new FirestorePermissionError({
            path: userDocRef.path,
            operation: 'create',
            requestResourceData: userData,
          });
          errorEmitter.emit('permission-error', permissionError);
          // Re-throw to be caught by the outer catch block and show a toast
          throw permissionError;
      });
      
      toast({
        title: "Account Created",
        description: "Your admin account has been created. Please log in to continue.",
      });

      // After signup, switch to login view and clear form
      setIsLogin(true);
      form.reset();

    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Sign Up Failed",
        description: error.message || "An unexpected error occurred.",
      });
    } finally {
      setIsPending(false);
    }
  }

  async function handleLogin(values: z.infer<typeof formSchema>) {
    setIsPending(true);
    try {
      await login(values);
      toast({
        title: "Success",
        description: "Welcome back!",
      });
      router.push("/");
      router.refresh(); // This is crucial to refresh the server state
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Authentication Failed",
        description: error.message || "An unexpected error occurred.",
      });
    } finally {
      setIsPending(false);
    }
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (isLogin) {
      handleLogin(values);
    } else {
      handleSignup(values);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isLogin ? "Admin Login" : "Create Admin Account"}</CardTitle>
        <CardDescription>
          {isLogin
            ? "Enter your credentials to access the admin dashboard."
            : "This is a one-time setup to create the admin user."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="admin@example.com"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLogin ? "Log In" : "Sign Up"}
            </Button>
          </form>
        </Form>
        {allowSignup && (
            <div className="mt-4 text-center text-sm">
            {isLogin ? "Need to create the admin user? " : "Already created the admin? "}
            <Button
                variant="link"
                className="p-0"
                onClick={() => {
                    setIsLogin(!isLogin);
                    form.reset();
                }}
            >
                {isLogin ? "Sign up" : "Log in"}
            </Button>
            </div>
        )}
      </CardContent>
    </Card>
  );
}

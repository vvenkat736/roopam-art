
"use server";

import { auth, db } from "@/firebase/config";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { z } from "zod";

const AuthSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

type AuthInput = z.infer<typeof AuthSchema>;

export async function signup(credentials: AuthInput) {
  const { email, password } = AuthSchema.parse(credentials);

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;
    
    // We only handle auth here. Document creation is now handled on the client.
    return { uid: user.uid, email: user.email };

  } catch (error: any) {
    if (error.code === 'auth/email-already-in-use') {
        throw new Error('This email is already registered. Please log in instead.');
    }
    console.error("Signup error:", error.code, error.message);
    throw new Error(error.message || "Failed to sign up.");
  }
}

export async function login(credentials: AuthInput) {
  const { email, password } = AuthSchema.parse(credentials);

  try {
    // The login function's only responsibility is to sign the user in.
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    return { uid: user.uid, email: user.email };
  } catch (error: any) {
    console.error("Login error:", error.code, error.message);
    // Provide more user-friendly error messages
    switch (error.code) {
      case "auth/user-not-found":
      case "auth/wrong-password":
      case "auth/invalid-credential":
        throw new Error("Invalid email or password.");
      default:
        throw new Error(error.message || "Failed to log in.");
    }
  }
}

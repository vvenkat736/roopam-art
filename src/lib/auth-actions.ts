
"use server";

import { auth, db } from "@/firebase/config";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { z } from "zod";

const AuthSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

type AuthInput = z.infer<typeof AuthSchema>;

// This is the designated admin email address.
const ADMIN_EMAIL = "rangapriya@gambroosden.com";

export async function signup(credentials: AuthInput) {
  const { email, password } = AuthSchema.parse(credentials);

  try {
    // 1. Create the user in Firebase Authentication
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    // 2. Create the user document in Firestore
    // This happens immediately after user creation.
    const userDocRef = doc(db, "users", user.uid);
    const isAdmin = user.email === ADMIN_EMAIL;
    const userData = {
        uid: user.uid,
        email: user.email,
        displayName: user.email,
        photoURL: "",
        isAdmin: isAdmin,
    };
    
    // We are not on the client, so we can't use our error emitter here.
    // We just let the error propagate.
    await setDoc(userDocRef, userData);

    return { uid: user.uid, email: user.email, isAdmin: isAdmin };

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
    // Document creation is handled by the signup function.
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

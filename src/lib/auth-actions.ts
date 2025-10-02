
"use server";

import { auth, db } from "@/firebase/config";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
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
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    // Explicitly check if the new user's email matches the admin email.
    const isAdmin = user.email === ADMIN_EMAIL;

    // Create a user document in Firestore with the correct isAdmin status.
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      email: user.email,
      displayName: user.email, // Default display name
      photoURL: "", // Default photo URL
      isAdmin: isAdmin,
    });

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
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    // After login, check if the user document exists in Firestore.
    const userDocRef = doc(db, "users", user.uid);
    const userDoc = await getDoc(userDocRef);

    // If the user document doesn't exist, create it.
    // This handles cases where auth user was created but Firestore doc failed.
    if (!userDoc.exists()) {
      const isAdmin = user.email === ADMIN_EMAIL;
      await setDoc(userDocRef, {
        uid: user.uid,
        email: user.email,
        displayName: user.email,
        photoURL: "",
        isAdmin: isAdmin,
      });
    }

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

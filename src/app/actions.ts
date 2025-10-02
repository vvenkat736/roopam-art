"use server";

import { z } from "zod";
import {
  assessCommissionRequest,
  type AssessCommissionRequestInput,
  type AssessCommissionRequestOutput,
} from "@/ai/flows/artwork-commission-status";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "@/firebase/config";
import { profile } from "@/lib/data";
import { revalidatePath } from "next/cache";

const CommissionDetailsSchema = z.object({
  commissionDetails: z.string(),
});

export async function assessCommission(
  input: z.infer<typeof CommissionDetailsSchema>
): Promise<AssessCommissionRequestOutput> {
  const validatedInput = CommissionDetailsSchema.parse(input);

  const aiInput: AssessCommissionRequestInput = {
    commissionDetails: validatedInput.commissionDetails,
    artistAvailability: profile.artistAvailability,
    artistStyle: profile.artistStyle,
  };

  try {
    const result = await assessCommissionRequest(aiInput);
    return result;
  } catch (error) {
    console.error("AI assessment failed:", error);
    // In a real app, you'd want more robust error handling.
    // For now, we'll return a default decline response.
    return {
      acceptCommission: false,
      reason:
        "An unexpected error occurred while assessing the request. Please try again later.",
    };
  }
}

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function login(input: z.infer<typeof loginSchema>) {
  try {
    const { email, password } = loginSchema.parse(input);
    // Note: This is a simplification. In a real app, you'd use Firebase Admin SDK
    // to create a custom token and sign in with that.
    // For this starter, we're using client-side SDK functions on the server, which is not standard.
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    revalidatePath("/");
    return { uid: userCredential.user.uid };
  } catch (error: any) {
    console.error("Login failed:", error.message);
    return { error: error.message };
  }
}

export async function logout() {
  try {
    await signOut(auth);
    revalidatePath("/");
    return { success: true };
  } catch (error: any) {
    console.error("Logout failed:", error.message);
    return { error: error.message };
  }
}


"use server";

import { z } from "zod";
import {
  assessCommissionRequest,
  type AssessCommissionRequestInput,
  type AssessCommissionRequestOutput,
} from "@/ai/flows/artwork-commission-status";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/firebase/config";
import type { ProfileData } from "@/lib/types";


const CommissionDetailsSchema = z.object({
  commissionDetails: z.string(),
});

async function getProfile() {
    const profileRef = doc(db, 'site/profile');
    const profileSnap = await getDoc(profileRef);
    if (!profileSnap.exists()) {
        throw new Error("Profile not found");
    }
    return profileSnap.data() as ProfileData;
}


export async function assessCommission(
  input: z.infer<typeof CommissionDetailsSchema>
): Promise<AssessCommissionRequestOutput> {
  const validatedInput = CommissionDetailsSchema.parse(input);
  const profile = await getProfile();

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
    return {
      acceptCommission: false,
      reason:
        "An unexpected error occurred while assessing the request. Please try again later.",
    };
  }
}

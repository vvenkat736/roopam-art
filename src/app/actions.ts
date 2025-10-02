"use server";

import { z } from "zod";
import {
  assessCommissionRequest,
  type AssessCommissionRequestInput,
  type AssessCommissionRequestOutput,
} from "@/ai/flows/artwork-commission-status";
import { profile } from "@/lib/data";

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

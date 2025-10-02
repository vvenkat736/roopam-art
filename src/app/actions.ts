
"use server";

import { z } from "zod";
import {
  assessCommissionRequest,
  type AssessCommissionRequestInput,
  type AssessCommissionRequestOutput,
} from "@/ai/flows/artwork-commission-status";
import { db } from "@/firebase/config"; // Correctly import db from the config file
import { collection, addDoc, updateDoc, doc, deleteDoc, setDoc, getDoc } from "firebase/firestore";
import type { Skill, Education, ProfileData, Artwork } from "@/lib/types";
import { revalidatePath } from "next/cache";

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

// --- Skill Actions ---
export async function addSkill(skillData: Omit<Skill, 'id'>) {
    await addDoc(collection(db, 'skills'), skillData);
    revalidatePath('/');
}

export async function updateSkill(skillId: string, skillData: Partial<Skill>) {
    await updateDoc(doc(db, 'skills', skillId), skillData);
    revalidatePath('/');
}

export async function deleteSkill(skillId: string) {
    await deleteDoc(doc(db, 'skills', skillId));
    revalidatePath('/');
}


// --- Education Actions ---
export async function addEducation(eduData: Omit<Education, 'id'>) {
    await addDoc(collection(db, 'education'), eduData);
    revalidatePath('/');
}

export async function updateEducation(eduId: string, eduData: Partial<Education>) {
    await updateDoc(doc(db, 'education', eduId), eduData);
    revalidatePath('/');
}

export async function deleteEducation(eduId: string) {
    await deleteDoc(doc(db, 'education', eduId));
    revalidatePath('/');
}

// --- Profile Actions ---
export async function updateProfile(profileData: Partial<ProfileData>) {
    await setDoc(doc(db, 'site/profile'), profileData, { merge: true });
    revalidatePath('/');
}

// --- Artwork Actions ---
export async function addArtwork(artworkData: Omit<Artwork, 'id' | 'createdAt'> & {createdAt: any}) {
    await addDoc(collection(db, 'artworks'), artworkData);
    revalidatePath('/');
}

export async function deleteArtwork(artworkId: string) {
    await deleteDoc(doc(db, 'artworks', artworkId));
    revalidatePath('/');
}


"use server";

import { z } from "zod";
import {
  assessCommissionRequest,
  type AssessCommissionRequestInput,
  type AssessCommissionRequestOutput,
} from "@/ai/flows/artwork-commission-status";
import { db } from "@/firebase/config";
import { collection, addDoc, updateDoc, doc, deleteDoc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import type { Skill, Education, ProfileData, Artwork } from "@/lib/types";
import { revalidatePath } from "next/cache";
import { FirestorePermissionError } from "@/firebase/errors";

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
    try {
        await addDoc(collection(db, 'skills'), skillData);
        revalidatePath('/');
    } catch (error: any) {
        if (error.code === 'permission-denied') {
            throw new FirestorePermissionError({
                path: 'skills',
                operation: 'create',
                requestResourceData: skillData
            });
        }
        throw error;
    }
}

export async function updateSkill(skillId: string, skillData: Partial<Skill>) {
    try {
        await updateDoc(doc(db, 'skills', skillId), skillData);
        revalidatePath('/');
    } catch (error: any) {
        if (error.code === 'permission-denied') {
            throw new FirestorePermissionError({
                path: `skills/${skillId}`,
                operation: 'update',
                requestResourceData: skillData
            });
        }
        throw error;
    }
}

export async function deleteSkill(skillId: string) {
    try {
        await deleteDoc(doc(db, 'skills', skillId));
        revalidatePath('/');
    } catch (error: any) {
        if (error.code === 'permission-denied') {
            throw new FirestorePermissionError({
                path: `skills/${skillId}`,
                operation: 'delete'
            });
        }
        throw error;
    }
}


// --- Education Actions ---
export async function addEducation(eduData: Omit<Education, 'id'>) {
    try {
        await addDoc(collection(db, 'education'), eduData);
        revalidatePath('/');
    } catch (error: any) {
         if (error.code === 'permission-denied') {
            throw new FirestorePermissionError({
                path: 'education',
                operation: 'create',
                requestResourceData: eduData
            });
        }
        throw error;
    }
}

export async function updateEducation(eduId: string, eduData: Partial<Education>) {
    try {
        await updateDoc(doc(db, 'education', eduId), eduData);
        revalidatePath('/');
    } catch (error: any) {
        if (error.code === 'permission-denied') {
            throw new FirestorePermissionError({
                path: `education/${eduId}`,
                operation: 'update',
                requestResourceData: eduData
            });
        }
        throw error;
    }
}

export async function deleteEducation(eduId: string) {
    try {
        await deleteDoc(doc(db, 'education', eduId));
        revalidatePath('/');
    } catch (error: any) {
        if (error.code === 'permission-denied') {
            throw new FirestorePermissionError({
                path: `education/${eduId}`,
                operation: 'delete'
            });
        }
        throw error;
    }
}

// --- Profile Actions ---
export async function updateProfile(profileData: Partial<ProfileData>) {
    try {
        await setDoc(doc(db, 'site/profile'), profileData, { merge: true });
        revalidatePath('/');
    } catch (error: any) {
        if (error.code === 'permission-denied') {
            throw new FirestorePermissionError({
                path: 'site/profile',
                operation: 'update',
                requestResourceData: profileData
            });
        }
        throw error;
    }
}

// --- Artwork Actions ---
export async function addArtwork(artworkData: Omit<Artwork, 'id' | 'createdAt'> & {createdAt: any}) {
    try {
        const dataWithTimestamp = { ...artworkData, createdAt: serverTimestamp() };
        await addDoc(collection(db, 'artworks'), dataWithTimestamp);
        revalidatePath('/');
    } catch (error: any) {
         if (error.code === 'permission-denied') {
            throw new FirestorePermissionError({
                path: 'artworks',
                operation: 'create',
                requestResourceData: artworkData
            });
        }
        throw error;
    }
}

export async function deleteArtwork(artworkId: string) {
    try {
        await deleteDoc(doc(db, 'artworks', artworkId));
        revalidatePath('/');
    } catch (error: any) {
        if (error.code === 'permission-denied') {
            throw new FirestorePermissionError({
                path: `artworks/${artworkId}`,
                operation: 'delete'
            });
        }
        throw error;
    }
}

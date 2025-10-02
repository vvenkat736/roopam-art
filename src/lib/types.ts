export type ArtworkStatus = 'Available' | 'Sold' | 'Commissionable';
export type ArtworkCategory = 'Biology' | 'Botany' | 'Microbiology' | 'Educational';

export interface Artwork {
  id: string;
  title: string;
  description: string;
  price: number;
  status: ArtworkStatus;
  category: ArtworkCategory;
  imageUrl: string;
  imageHint?: string;
  createdAt: any;
}

export interface Skill {
  name: string;
  level: number; // A percentage from 0 to 100
  order?: number;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Education {
  institution: string;
  degree: string;
  description: string;
  order?: number;
}

export type ProfileData = {
    name: string;
    title: string;
    bio: string;
    artistAvailability: string;
    artistStyle: string;
    contact: {
        email: string;
        social: {
            twitter: string;
            instagram: string;
            linkedin: string;
        };
    };
};

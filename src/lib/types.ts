export type ArtworkStatus = 'Available' | 'Sold' | 'Commissionable';

export interface Artwork {
  id: string;
  title: string;
  description: string;
  price: number;
  status: ArtworkStatus;
  imageId: string;
}

export interface Skill {
  name: string;
  level: number; // A percentage from 0 to 100
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  description: string;
}

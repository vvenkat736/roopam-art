
import { type SkillCategory, type Education } from './types';

export const profile = {
  name: 'Rangapriya Aravamudhan',
  title: 'Scientific Illustrator & Art Designer',
  bio: "A scientific illustrator and art designer with a strong background in natural science and biotechnology, passionate about teaching and explaining science through visual arts. Skilled at translating complex scientific concepts into visuals that are accessible to those with little science background.",
  contact: {
    email: 'gambroo@gmail.com',
    social: {
      twitter: 'https://twitter.com/rangapriya',
      instagram: 'https://instagram.com/rangapriya',
      linkedin: 'https://www.linkedin.com/in/rangapriya-aravamudhan-56873531/',
    },
  },
  artistAvailability: "Currently available for 1-2 new commissions per month, depending on complexity. Priority is given to projects that align with themes of nature, technology, and surrealism.",
  artistStyle: "The artist's style is characterized by a blend of surrealism and scientific illustration, often using vibrant color palettes and intricate details. They are proficient in both traditional mediums like oil painting and digital tools like Procreate and Blender."
};

export const skills: SkillCategory[] = [
  {
    category: 'Artistic',
    skills: [
      { name: 'Strong artistic skills with understanding of colors and textures', level: 95 },
      { name: 'Proficient in Procreate software', level: 90 },
      { name: 'Experienced with watercolor and acrylics', level: 85 },
      { name: 'Deep understanding of plant and animal anatomy', level: 92 },
    ],
  },
  {
    category: 'Soft Skills',
    skills: [
      { name: 'Good storyteller with excellent communication skills', level: 95 },
      { name: 'Strong attention to detail', level: 90 },
      { name: 'Can-do attitude and openness to ideas', level: 92 },
      { name: 'Highly efficient and organized with multiple projects', level: 88 },
    ],
  },
];

export const education: Education[] = [
    {
        institution: 'Bishop Heber College',
        degree: 'Master of Science in Biotechnology',
        period: '',
        description: ''
    },
    {
        institution: 'Bishop Heber College',
        degree: 'Postgraduate Diploma in Bioinformatics',
        period: '',
        description: ''
    },
    {
        institution: 'Distance Program',
        degree: 'Scientific Illustration',
        period: 'Currently Pursuing',
        description: ''
    }
];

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

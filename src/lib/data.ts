import { type Artwork, type SkillCategory, type Education } from './types';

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

export const artworks: Artwork[] = [
  {
    id: '1',
    title: 'Celestial Bloom',
    description:
      'A vibrant abstract painting exploring the birth of a star, painted with acrylics on a large canvas.',
    price: 1200,
    status: 'Available',
    imageId: 'artwork_1',
    category: 'Biology'
  },
  {
    id: '2',
    title: 'Forest Spirit',
    description:
      'A digital illustration of a mythical creature in a mystical forest, focusing on atmospheric lighting.',
    price: 850,
    status: 'Available',
    imageId: 'artwork_2',
    category: 'Botany'
  },
  {
    id: '3',
    title: 'Sunrise Over the Ridge',
    description:
      'A serene landscape painting of a mountain range at sunrise, capturing the first light of day.',
    price: 2500,
    status: 'Sold',
    imageId: 'artwork_3',
    category: 'Educational'
  },
  {
    id: '4',
    title: 'Echoes of Antiquity',
    description:
      'A detailed pencil sketch of a classical statue, focusing on texture and shadow.',
    price: 600,
    status: 'Commissionable',
    imageId: 'artwork_4',
    category: 'Biology'
  },
  {
    id: '5',
    title: 'Pixel Blast',
    description:
      'A colorful pop art piece inspired by retro video games and comic books.',
    price: 750,
    status: 'Available',
    imageId: 'artwork_5',
    category: 'Educational'
  },
  {
    id: '6',
    title: 'Metropolis in Rain',
    description:
      'A watercolor painting of a bustling city street, with colors bleeding to represent rain and reflections.',
    price: 1800,
    status: 'Sold',
    imageId: 'artwork_6',
    category: 'Microbiology'
  },
];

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

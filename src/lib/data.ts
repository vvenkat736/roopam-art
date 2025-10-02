import { type Artwork, type SkillCategory, type Education } from './types';

export const profile = {
  name: 'Rangapriya',
  title: 'Multi-Disciplinary Artist & Scientist',
  bio: "Rangapriya is a visionary artist and scientist whose work explores the intricate connections between the natural world and human consciousness. With a background in both fine arts and computational biology, their creations are a unique fusion of organic forms and digital precision. This portfolio, Gamboo's Den, is a curated space showcasing a journey through diverse mediums and concepts.",
  contact: {
    email: 'rangapriya@example.com',
    social: {
      twitter: 'https://twitter.com/rangapriya',
      instagram: 'https://instagram.com/rangapriya',
      linkedin: 'https://linkedin.com/in/rangapriya',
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
  },
  {
    id: '2',
    title: 'Forest Spirit',
    description:
      'A digital illustration of a mythical creature in a mystical forest, focusing on atmospheric lighting.',
    price: 850,
    status: 'Available',
    imageId: 'artwork_2',
  },
  {
    id: '3',
    title: 'Sunrise Over the Ridge',
    description:
      'A serene landscape painting of a mountain range at sunrise, capturing the first light of day.',
    price: 2500,
    status: 'Sold',
    imageId: 'artwork_3',
  },
  {
    id: '4',
    title: 'Echoes of Antiquity',
    description:
      'A detailed pencil sketch of a classical statue, focusing on texture and shadow.',
    price: 600,
    status: 'Commissionable',
    imageId: 'artwork_4',
  },
  {
    id: '5',
    title: 'Pixel Blast',
    description:
      'A colorful pop art piece inspired by retro video games and comic books.',
    price: 750,
    status: 'Available',
    imageId: 'artwork_5',
  },
  {
    id: '6',
    title: 'Metropolis in Rain',
    description:
      'A watercolor painting of a bustling city street, with colors bleeding to represent rain and reflections.',
    price: 1800,
    status: 'Sold',
    imageId: 'artwork_6',
  },
];

export const skills: SkillCategory[] = [
  {
    category: 'Artistic',
    skills: [
      { name: 'Oil Painting', level: 95 },
      { name: 'Digital Illustration (Procreate)', level: 90 },
      { name: '3D Modeling (Blender)', level: 80 },
      { name: 'Concept Art', level: 88 },
      { name: 'Character Design', level: 92 },
    ],
  },
  {
    category: 'Scientific',
    skills: [
      { name: 'Computational Biology', level: 85 },
      { name: 'Data Visualization', level: 90 },
      { name: 'Python (for scientific computing)', level: 75 },
      { name: 'Bioinformatics', level: 70 },
    ],
  },
  {
    category: 'Soft Skills',
    skills: [
      { name: 'Creative Problem Solving', level: 95 },
      { name: 'Project Management', level: 85 },
      { name: 'Client Collaboration', level: 90 },
      { name: 'Interdisciplinary Communication', level: 95 },
    ],
  },
];

export const education: Education[] = [
    {
        institution: 'Rhode Island School of Design (RISD)',
        degree: 'Master of Fine Arts (MFA), Digital + Media',
        period: '2018 - 2020',
        description: 'Focused on the intersection of art, technology, and science. Thesis project involved creating a bio-interactive art installation.'
    },
    {
        institution: 'University of California, Berkeley',
        degree: 'Bachelor of Science (B.S.), Molecular & Cell Biology',
        period: '2014 - 2018',
        description: 'Emphasis on developmental biology. Minor in Fine Arts, where I cultivated my passion for scientific illustration.'
    }
];

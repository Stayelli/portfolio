import {
  BrandingJoaquinsantos,
  BrandingMkjp,
  BrandingPausepaws,
  BrandingTgms,
  PhotoCapeaguilar,
  PhotoCasetify,
  PhotoFlowerknows,
  PhotoFoodphotog,
  PhotoKristel,
  PhotoMoto,
  PhotoRedconcept,
  PhotoStreethk,
  PhotoTattoo,
  ThreeD,
} from '../images';

export type ProjectCategory = 'Videos' | 'Photography' | 'Branding' | '3D';
export type AspectRatio = '16:9' | '9:16' | '4:3';

export interface ProjectImage {
  id: string;
  src: string;
  title: string;
  description?: string;
  isVideo?: boolean;
  youtubeId?: string;
  thumbnail?: string;
}

export interface TechSpecs {
  camera?: string;
  lenses?: string;
  software?: string;
  colorPipeline?: string;
  deliverables?: string;
}

export interface CaseStudyNotes {
  brief?: string;
  approach?: string;
  outcome?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  aspectRatio?: AspectRatio;
  description: string;
  coverImage: string;
  images: ProjectImage[];
  client?: string;
  year: string;
  /** Optional ISO-8601 publish date (e.g. "2026-07-11") for VideoObject JSON-LD */
  uploadDate?: string;
  /** Optional ISO-8601 duration (e.g. "PT1M4S") for VideoObject JSON-LD */
  duration?: string;
  roles: string[];
  tags: string[];
  specs?: TechSpecs;
  caseStudy?: CaseStudyNotes;
}

/** Swap this single ID once a dedicated flagship Showreel is uploaded to YouTube. */
export const FEATURED_REEL_ID = 'showreel-2026';

/**
 * Selects a cover frame by stable filename fragment instead of array index,
 * preventing Windows vs. Linux sorting shifts from swapping covers.
 */
function pickCover(list: readonly string[], filenameMatch: string): string {
  return list.find((src) => src.includes(filenameMatch)) ?? list[0] ?? '';
}

export const portfolioProjects: PortfolioProject[] = [
 // ==========================================================================
  // VIDEO & POST-PRODUCTION — WIDESCREEN (16:9)
  // ==========================================================================
  {
    id: 'showreel-2026',
    title: 'Color Grading & Cinematography Showreel 2026',
    category: 'Videos',
    aspectRatio: '16:9',
    description:
      'Selected 2026 cinematography and color grading reel spanning Hong Kong street visuals, narrative sequences, live performance, documentary action, and apparel concept work.',
    coverImage: 'https://i.ytimg.com/vi/awpmkhL2lq4/maxresdefault.jpg',
    client: 'Personal',
    year: '2026',
    uploadDate: '2026-07-11',
    duration: 'PT1M4S',
    roles: ['Cinematography', 'Editing', 'Color Grading'],
    tags: ['Showreel', 'Color Grading', 'Cinematography'],
    images: [
      {
        id: 'showreel-2026-video',
        src: 'https://youtu.be/awpmkhL2lq4',
        youtubeId: 'awpmkhL2lq4',
        thumbnail: 'https://i.ytimg.com/vi/awpmkhL2lq4/maxresdefault.jpg',
        title: 'Stayelli - Color Grading & Cinematography Showreel 2026',
        description:
          '2026 cinematography and color grading showreel by Stayelli.',
        isVideo: true,
      },
    ],
  },
  {
    id: 'cinematic-reel-2024',
    title: 'Claws by Tenshi',
    category: 'Videos',
    aspectRatio: '16:9',
    description:
      'Handheld shooting and color grading work using S-Log2 with an ITU-709 matrix on an 8-bit camera (Sony A6400).',
    coverImage: 'https://i.ytimg.com/vi/6ZqdL4Pbz6Q/maxresdefault.jpg',
    client: 'Personal',
    year: '2025',
    roles: ['Cinematography', 'Editing', 'Color Grading'],
    tags: ['Cinematography', 'Color Grading', 'Handheld Rig'],
    specs: {
      camera: 'Sony A6400 (8-bit)',
      colorPipeline: 'S-Log2 · ITU-709 Matrix',
    },
    images: [
      {
        id: 'cinematic-reel-2024-1',
        src: 'https://youtu.be/6ZqdL4Pbz6Q',
        youtubeId: '6ZqdL4Pbz6Q',
        thumbnail: 'https://i.ytimg.com/vi/6ZqdL4Pbz6Q/maxresdefault.jpg',
        title: 'Claws by Tenshi',
        description:
          'Handheld shooting and color grading showcase captured on Sony A6400 in S-Log2.',
        isVideo: true,
      },
    ],
  },
  {
    id: 'js-color-grading',
    title: 'Color Grading for Joaquin Santos',
    category: 'Videos',
    aspectRatio: '16:9',
    description:
      'Commissioned color grading matching motorcycle documentary footage captured across DJI Osmo, DJI Mini 4 Pro, and GoPro Hero 9 camera sources.',
    coverImage: 'https://i.ytimg.com/vi/2HXWvLMD5cw/maxresdefault.jpg',
    client: 'Joaquin Santos',
    year: '2025',
    roles: ['Color Grading'],
    tags: ['Color Pipeline', 'Documentary', 'Multi-Cam Match'],
    specs: {
      camera: 'DJI Osmo, DJI Mini 4 Pro, GoPro Hero 9',
      deliverables: 'Multi-camera matched documentary grade',
    },
    images: [
      {
        id: 'js-color-grading-1',
        src: 'https://youtu.be/2HXWvLMD5cw',
        youtubeId: '2HXWvLMD5cw',
        thumbnail: 'https://i.ytimg.com/vi/2HXWvLMD5cw/maxresdefault.jpg',
        title: 'Color Grading for Joaquin Santos',
        description:
          'Color grading reel for Joaquin Santos motorcycle documentary.',
        isVideo: true,
      },
    ],
  },
  {
    id: 'penrose-lyric',
    title: 'Lexie Liu — Penrose Lyric Video',
    category: 'Videos',
    aspectRatio: '16:9',
    description:
      'Kinetic typography lyric video for Lexie Liu\'s "Penrose" built in Adobe After Effects and Premiere Pro.',
    coverImage: 'https://i.ytimg.com/vi/eLaTL3bNzvc/hqdefault.jpg',
    client: 'Personal',
    year: '2025',
    roles: ['Motion Graphics', 'Editing'],
    tags: ['Kinetic Typography', 'Motion Graphics', 'Music Video'],
    specs: {
      software: 'Adobe After Effects, Premiere Pro',
    },
    images: [
      {
        id: 'penrose-lyric-1',
        src: 'https://youtu.be/eLaTL3bNzvc',
        youtubeId: 'eLaTL3bNzvc',
        thumbnail: 'https://i.ytimg.com/vi/eLaTL3bNzvc/hqdefault.jpg',
        title: 'Lexie Liu — Penrose Lyric Video',
        description:
          'Kinetic typography lyric video built in Adobe After Effects and Premiere Pro.',
        isVideo: true,
      },
    ],
  },

  // ==========================================================================
  // VIDEO & POST-PRODUCTION — VERTICAL (9:16)
  // ==========================================================================
  {
    id: 'lb-concept-1',
    title: 'LahatBawal — Mini Concept #1',
    category: 'Videos',
    aspectRatio: '9:16',
    description:
      'First mini concept for LahatBawal, an apparel startup. Gimbal footage was captured on Sony A6300 and handheld footage on Sony A6400, edited and graded in DaVinci Resolve 20.',
    coverImage: 'https://i.ytimg.com/vi/KqIBkupGqfE/hqdefault.jpg',
    client: 'LahatBawal AXL',
    year: '2026',
    roles: ['Cinematography', 'Editing', 'Color Grading'],
    tags: ['Streetwear', 'Apparel Concept', 'Vertical'],
    specs: {
      camera: 'Sony A6400 (handheld), Sony A6300 (gimbal)',
      software: 'DaVinci Resolve 20',
      colorPipeline: 'S-Log2',
    },
    images: [
      {
        id: 'lb-concept-1-video',
        src: 'https://www.youtube.com/shorts/KqIBkupGqfE',
        youtubeId: 'KqIBkupGqfE',
        thumbnail: 'https://i.ytimg.com/vi/KqIBkupGqfE/hqdefault.jpg',
        title: 'LahatBawal — Mini Concept #1',
        description:
          'First mini concept for LahatBawal shot in S-Log2 and finished in DaVinci Resolve 20.',
        isVideo: true,
      },
    ],
  },
  {
    id: 'lb-concept-2',
    title: 'LahatBawal — Mini Concept #2',
    category: 'Videos',
    aspectRatio: '9:16',
    description:
      'Second mini concept for LahatBawal, an apparel startup. Gimbal footage was captured on Sony A6300 and handheld footage on Sony A6400, edited and graded in DaVinci Resolve 20.',
    coverImage: 'https://i.ytimg.com/vi/iIlphnFb1RI/hqdefault.jpg',
    client: 'LahatBawal AXL',
    year: '2026',
    roles: ['Cinematography', 'Editing', 'Color Grading'],
    tags: ['Streetwear', 'Apparel Concept', 'Vertical'],
    specs: {
      camera: 'Sony A6400 (handheld), Sony A6300 (gimbal)',
      software: 'DaVinci Resolve 20',
      colorPipeline: 'S-Log2',
    },
    images: [
      {
        id: 'lb-concept-2-video',
        src: 'https://www.youtube.com/shorts/iIlphnFb1RI',
        youtubeId: 'iIlphnFb1RI',
        thumbnail: 'https://i.ytimg.com/vi/iIlphnFb1RI/hqdefault.jpg',
        title: 'LahatBawal — Mini Concept #2',
        description:
          'Second mini concept for LahatBawal shot in S-Log2 and finished in DaVinci Resolve 20.',
        isVideo: true,
      },
    ],
  },
  {
    id: 'al80-color-grading',
    title: 'AL80 Keyboard Color Grading',
    category: 'Videos',
    aspectRatio: '9:16',
    description:
      'Color grading study on a mechanical keyboard unboxing captured with the Sony A6400 and Sony 35mm f/1.8 OSS lens.',
    coverImage: 'https://i.ytimg.com/vi/uBmibJMn9qs/maxresdefault.jpg',
    client: 'Personal',
    year: '2025',
    roles: ['Cinematography', 'Color Grading'],
    tags: ['Product Video', 'Color Grading', 'Tech B-Roll'],
    specs: {
      camera: 'Sony A6400',
      lenses: 'Sony 35mm f/1.8 OSS',
    },
    images: [
      {
        id: 'al80-cg-1',
        src: 'https://youtube.com/shorts/uBmibJMn9qs',
        youtubeId: 'uBmibJMn9qs',
        thumbnail: 'https://i.ytimg.com/vi/uBmibJMn9qs/maxresdefault.jpg',
        title: 'AL80 Keyboard Color Grading',
        description:
          'Keyboard unboxing grade captured on Sony A6400 with the 35mm f/1.8 OSS.',
        isVideo: true,
      },
    ],
  },
  {
    id: 'metrohk-cinematic',
    title: 'Hong Kong Metro',
    category: 'Videos',
    aspectRatio: '9:16',
    description:
      'Early urban cinematography and color grading study in Hong Kong shot on Sony A6400 across 16–50mm OSS, 35mm f/1.8 OSS, and 50mm f/1.8 OSS lenses.',
    coverImage: 'https://i.ytimg.com/vi/rV5BhvNZmcI/maxresdefault.jpg',
    client: 'Personal',
    year: '2024',
    roles: ['Cinematography', 'Editing', 'Color Grading'],
    tags: ['Urban Cinematography', 'Travel Film', 'Color Spaces'],
    specs: {
      camera: 'Sony A6400',
      lenses: 'Sony 16–50mm OSS, 35mm f/1.8 OSS, 50mm f/1.8 OSS',
    },
    images: [
      {
        id: 'metrohk-cinematic-1',
        src: 'https://youtube.com/shorts/rV5BhvNZmcI',
        youtubeId: 'rV5BhvNZmcI',
        thumbnail: 'https://i.ytimg.com/vi/rV5BhvNZmcI/maxresdefault.jpg',
        title: 'Hong Kong Metro',
        description:
          'Early urban cinematography and color space study shot in Hong Kong.',
        isVideo: true,
      },
    ],
  },

  // ==========================================================================
  // PHOTOGRAPHY ARCHIVE
  // ==========================================================================
  {
    id: 'flowerknows',
    title: 'Flower Knows',
    category: 'Photography',
    aspectRatio: '4:3',
    description:
      'Studio product shots for the Flower Knows Violet Strawberry Rococo All-in Gift Set.',
    coverImage: pickCover(PhotoFlowerknows, 'flowerk_0_'),
    year: '2024',
    client: 'Flower Knows',
    roles: ['Photography', 'Lighting', 'Retouching'],
    tags: ['Product Photography', 'Studio Lighting', 'Commercial'],
    images: PhotoFlowerknows.map((src, idx) => ({
      id: `flowerknows-${idx + 1}`,
      src,
      title: `Flower Knows ${idx + 1}`,
    })),
  },
  {
    id: 'casetify',
    title: 'Casetify AirPods Case',
    category: 'Photography',
    aspectRatio: '4:3',
    description: 'Studio product photography for Casetify AirPods case.',
    coverImage: pickCover(PhotoCasetify, 'casetify_airpods1_'),
    year: '2024',
    client: 'Casetify',
    roles: ['Photography', 'Retouching'],
    tags: ['Tech Accessories', 'Product Photography', 'Commercial'],
    images: PhotoCasetify.map((src, idx) => ({
      id: `casetify-${idx + 1}`,
      src,
      title: `Casetify ${idx + 1}`,
    })),
  },
  {
    id: 'redconcept',
    title: 'Red Concept',
    category: 'Photography',
    aspectRatio: '4:3',
    description: 'Red-themed conceptual studio lighting shoot.',
    coverImage: pickCover(PhotoRedconcept, 'redc_6_'),
    year: '2024',
    client: 'Personal',
    roles: ['Creative Direction', 'Photography', 'Color'],
    tags: ['Creative Direction', 'Conceptual', 'Studio'],
    images: PhotoRedconcept.map((src, idx) => ({
      id: `redconcept-${idx + 1}`,
      src,
      title: `Red Concept ${idx + 1}`,
    })),
  },
  {
    id: 'tattoo-branding',
    title: 'Tattoo Photography for JianL',
    category: 'Photography',
    aspectRatio: '4:3',
    description: 'Brand and promotional photography for JianL Tattoos.',
    coverImage: pickCover(PhotoTattoo, 'tatt_1_'),
    year: '2024',
    client: 'JianL Tattoos',
    roles: ['Photography', 'Grading'],
    tags: ['Brand Photography', 'Lifestyle'],
    images: PhotoTattoo.map((src, idx) => ({
      id: `tattoo-${idx + 1}`,
      src,
      title: `JianL Tattoos ${idx + 1}`,
    })),
  },
  {
    id: 'foodphotog',
    title: 'Food Photography',
    category: 'Photography',
    aspectRatio: '4:3',
    description: 'Commercial-style food photography.',
    coverImage: pickCover(PhotoFoodphotog, 'takoyaki_1_'),
    year: '2024',
    client: 'Personal',
    roles: ['Photography', 'Styling'],
    tags: ['Food Styling', 'Commercial'],
    images: PhotoFoodphotog.map((src, idx) => ({
      id: `foodphotog-${idx + 1}`,
      src,
      title: `Food Photography ${idx + 1}`,
    })),
  },
  {
    id: 'moto-adventures',
    title: 'Motorcycles & Adventures',
    category: 'Photography',
    aspectRatio: '4:3',
    description: 'Automotive and motorcycle photography across the Philippines and Hong Kong.',
    coverImage: pickCover(PhotoMoto, 'hondahk_2_'),
    year: '2024',
    client: 'Personal',
    roles: ['Photography', 'Editing'],
    tags: ['Automotive', 'Action', 'Lifestyle'],
    images: PhotoMoto.map((src, idx) => ({
      id: `moto-${idx + 1}`,
      src,
      title: `Motorcycle Series ${idx + 1}`,
    })),
  },
  {
    id: 'streethk',
    title: 'Streets of Hong Kong',
    category: 'Photography',
    aspectRatio: '4:3',
    description: 'Candid urban and night street photography across Hong Kong.',
    coverImage: pickCover(PhotoStreethk, 'streethk_3_'),
    year: '2022–2024',
    client: 'Personal',
    roles: ['Photography', 'Color Grading'],
    tags: ['Street Photography', 'Urban', 'Candid'],
    images: PhotoStreethk.map((src, idx) => ({
      id: `streethk-${idx + 1}`,
      src,
      title: `Streets of Hong Kong ${idx + 1}`,
    })),
  },
  {
    id: 'capeaguilar',
    title: "Cape D'Aguilar",
    category: 'Photography',
    aspectRatio: '4:3',
    description:
      "Coastal landscape frames captured at Cape D'Aguilar, Hong Kong, on iPhone 14 Pro.",
    coverImage: pickCover(PhotoCapeaguilar, 'cda_3_'),
    year: '2024',
    client: 'Personal',
    roles: ['Photography'],
    tags: ['Landscape', 'Mobile Photography'],
    specs: {
      camera: 'iPhone 14 Pro',
    },
    images: PhotoCapeaguilar.map((src, idx) => ({
      id: `capeaguilar-${idx + 1}`,
      src,
      title: `Cape D'Aguilar ${idx + 1}`,
    })),
  },
  {
    id: 'kristel-photos',
    title: 'Portraits of my Partner',
    category: 'Photography',
    aspectRatio: '4:3',
    description: 'Natural-light and candid lifestyle portraits across Hong Kong and Manila.',
    coverImage: pickCover(PhotoKristel, 'kristelhk_6_'),
    year: 'Mixed',
    client: 'Personal',
    roles: ['Photography', 'Retouching'],
    tags: ['Portraiture', 'Lifestyle', 'Candid'],
    images: PhotoKristel.map((src, idx) => ({
      id: `kristel-${idx + 1}`,
      src,
      title: `Portrait ${idx + 1}`,
    })),
  },

  // ==========================================================================
  // BRANDING ARCHIVE
  // ==========================================================================
  {
    id: 'mkjp',
    title: 'MKJP Branding',
    category: 'Branding',
    aspectRatio: '4:3',
    description: 'Logo system for MKJP, an interior design student in the Philippines.',
    coverImage: pickCover(BrandingMkjp, 'mk_logo1_'),
    year: '2025',
    client: 'MKJP',
    roles: ['Brand Identity', 'Logo Design'],
    tags: ['Brand Identity', 'Logo Design'],
    images: BrandingMkjp.map((src, idx) => ({
      id: `mkjp-${idx + 1}`,
      src,
      title: `MKJP ${idx + 1}`,
    })),
  },
  {
    id: 'pausepaws',
    title: 'Pausepaws Branding',
    category: 'Branding',
    aspectRatio: '4:3',
    description:
      'Visual identity and packaging mockups for Pausepaws, a pet grooming service concept.',
    coverImage: pickCover(BrandingPausepaws, 'pp_pa3_mu2_'),
    year: '2025',
    client: 'Concept',
    roles: ['Brand Identity', 'Packaging Mockups'],
    tags: ['Brand Concept', 'Identity Design', 'Packaging'],
    images: BrandingPausepaws.map((src, idx) => ({
      id: `pausepaws-${idx + 1}`,
      src,
      title: `Pausepaws ${idx + 1}`,
    })),
  },
  {
    id: 'tgms',
    title: 'TGMS Branding',
    category: 'Branding',
    aspectRatio: '4:3',
    description: 'Identity collateral for TheGrace Medical Services.',
    coverImage: pickCover(BrandingTgms, 'tgms_mockup1_'),
    year: '2024',
    client: 'TheGrace Medical Services',
    roles: ['Brand Identity', 'Collateral'],
    tags: ['Corporate Design', 'Brand Identity'],
    images: BrandingTgms.map((src, idx) => ({
      id: `tgms-${idx + 1}`,
      src,
      title: `TGMS ${idx + 1}`,
    })),
  },
  {
    id: 'joaquinsantos',
    title: 'Joaquin Santos Branding',
    category: 'Branding',
    aspectRatio: '4:3',
    description:
      'Identity mark for Joaquin Santos, a music producer based in the Philippines.',
    coverImage: pickCover(BrandingJoaquinsantos, 'js_logo1_'),
    year: '2019',
    client: 'Joaquin Santos',
    roles: ['Brand Identity', 'Logo Design'],
    tags: ['Brand Identity', 'Music Industry'],
    images: BrandingJoaquinsantos.map((src, idx) => ({
      id: `joaquinsantos-${idx + 1}`,
      src,
      title: `Joaquin Santos ${idx + 1}`,
    })),
  },

  // ==========================================================================
  // 3D ARCHIVE
  // ==========================================================================
  {
    id: 'mod-3d',
    title: '3D Sanctuary Hills',
    category: '3D',
    aspectRatio: '4:3',
    description:
      '3D modeling, texturing, staging, and rendering study in 3ds Max inspired by Sanctuary Hills from Fallout 4.',
    coverImage: pickCover(ThreeD, 'mod_sanc1_'),
    year: '2024',
    client: 'Personal',
    roles: ['3D Modeling', 'Texturing', 'Rendering'],
    tags: ['3D Modeling', 'Environment', 'Texturing'],
    specs: {
      software: 'Autodesk 3ds Max',
    },
    images: ThreeD.map((src, idx) => ({
      id: `mod-3d-${idx + 1}`,
      src,
      title: `Sanctuary Hills Render ${idx + 1}`,
    })),
  },
];

export const categoryLabels: Record<ProjectCategory, string> = {
  Videos: 'Video & Post',
  Photography: 'Photography',
  Branding: 'Branding',
  '3D': '3D',
};
export type ProjectType = 'live' | 'concept' | 'coming_soon';

export type ProjectCategory = 
  | 'School Website'
  | 'Attar & Perfume Website'
  | 'Luxury Leather Brand Website'
  | 'Car Booking & Travel Website'
  | 'RO Water Purifier Business Website'
  | 'Luxury Attar / Fragrance Brand'
  | 'Fragrance E-Commerce Concept'
  | 'Travel Technology'
  | 'Water Purification Business';

export interface PlanetTheme {
  primaryColor: string; // Tailwind hex or rgb, e.g. '#38bdf8'
  secondaryColor: string;
  glowColor: string;
  orbitRadius: number; // relative distance in pixels for orbit representation
  orbitSpeed: number; // animation speed
  textureStyle: 'cyan-grid' | 'purple-nebula' | 'gold-rings' | 'blue-water' | 'emerald-vector' | 'crimson-flare';
  badgeText: string;
}

export interface Project {
  id: string;
  number: string;
  name: string;
  category: string;
  type: ProjectType;
  filterCategory: 'BUSINESS' | 'E-COMMERCE' | 'FRAGRANCE' | 'TRAVEL' | 'SERVICES' | 'BRANDING';
  description: string;
  detailedDescription: string;
  image: string;
  gallery: string[];
  url?: string; // ONLY present if live site exists
  technologies: string[];
  featured?: boolean;
  planetTheme: PlanetTheme;
  features: string[];
  interactiveDemoType?: 'car_fare' | 'ro_booking' | 'attar_notes' | 'leather_customizer' | 'school_preview';
}

export interface CreativeWork {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
}

export interface GalleryItem {
  id: string;
  projectId: string;
  projectName: string;
  category: string;
  title: string;
  image: string;
  path: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  icon: string;
}

export interface Capability {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  highlights: string[];
}

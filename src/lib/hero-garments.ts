export interface HeroGarment {
  id: string;
  label: string;
  shortLabel: string;
  src: string;
  href: string;
  fabricNote: string;
  restX: number;
  restZ: number;
  restScale: number;
  worldHeight: number;
  sortOrder: number;
  isPublished: boolean;
}

export const DEFAULT_HERO_GARMENTS: HeroGarment[] = [
  { id: 'indo-western', label: 'Indo-Western', shortLabel: 'Indo-\nWestern', src: '/images/hero-indowestern.png', href: '/collections?category=indo-western', fabricNote: 'Jet Black Velvet · Hand-Set Crystal & Cutdana', restX: -1.24, restZ: -0.05, restScale: 0.84, worldHeight: 2.72, sortOrder: 0, isPublished: true },
  { id: 'kurta', label: 'Embroidered Kurta', shortLabel: 'Embroidered\nKurta', src: '/images/hero-kurta.png', href: '/collections?category=kurta', fabricNote: 'Charcoal Silk-Chanderi · Silver & Gunmetal Zari', restX: -0.41, restZ: -0.07, restScale: 0.85, worldHeight: 2.75, sortOrder: 1, isPublished: true },
  { id: 'sherwani', label: 'Royal Sherwani', shortLabel: 'Royal\nSherwani', src: '/images/hero-sherwani.png', href: '/collections?category=sherwani', fabricNote: 'Ivory Raw Silk · Antique Gold Hand-Embellishment', restX: 0.42, restZ: -0.09, restScale: 0.9, worldHeight: 2.9, sortOrder: 2, isPublished: true },
  { id: 'indo-western-classic', label: 'Classic Indo-Western', shortLabel: 'Classic\nIndo-Western', src: '/images/hero-indowestern-classic.png', href: '/collections?category=indo-western', fabricNote: 'Matte Jet Black · Silver Micro-Bead & Cutdana', restX: 1.25, restZ: -0.11, restScale: 0.84, worldHeight: 2.68, sortOrder: 3, isPublished: true },
];

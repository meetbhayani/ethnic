/**
 * Fixed image spots on the website that admins can replace (Admin → Site Images).
 * A spot shows `defaultSrc` until an admin uploads a replacement.
 * Fabric photos come from Admin → Products; Craftsmanship photos from Admin → Craftsmanship.
 */
export interface SiteImageSlot {
  key: string;
  label: string;
  group: string;
  /** Where it appears, shown to admins. */
  where: string;
  defaultSrc: string;
  /** Suggested shape, e.g. "4:3 landscape". */
  shape: string;
  media?: 'image' | 'video';
}

export const SITE_IMAGE_SLOTS: SiteImageSlot[] = [
  {
    key: 'home.hero.background',
    label: 'Hero background',
    group: 'Home page',
    where: 'Home - hero background',
    defaultSrc: '/images/hero-atelier-bg.jpg',
    shape: '16:9 landscape',
  },
  {
    key: 'home.hero.video',
    label: 'Hero background video',
    group: 'Home page',
    where: 'Home - hero background (optional replacement)',
    defaultSrc: '',
    shape: '16:9 landscape',
    media: 'video',
  },
  {
    key: 'home.hero.garment.indo-western',
    label: 'Hero Indo-Western image',
    group: 'Home page',
    where: 'Home - hero garment selector',
    defaultSrc: '/images/hero-indowestern.png',
    shape: '3:4 portrait',
  },
  {
    key: 'home.hero.garment.kurta',
    label: 'Hero Kurta image',
    group: 'Home page',
    where: 'Home - hero garment selector',
    defaultSrc: '/images/hero-kurta.png',
    shape: '3:4 portrait',
  },
  {
    key: 'home.hero.garment.sherwani',
    label: 'Hero Sherwani image',
    group: 'Home page',
    where: 'Home - hero garment selector',
    defaultSrc: '/images/hero-sherwani.png',
    shape: '3:4 portrait',
  },
  {
    key: 'home.hero.garment.classic',
    label: 'Hero Classic Indo-Western image',
    group: 'Home page',
    where: 'Home - hero garment selector',
    defaultSrc: '/images/hero-indowestern-classic.png',
    shape: '3:4 portrait',
  },
  {
    key: 'home.embellishment.bead',
    label: 'Bead & Cutdana',
    group: 'Home - Embroidery & Production',
    where: 'Home - The Art of Embellishment - Bead & Cutdana',
    defaultSrc: '',
    shape: '1:1 square',
  },
  {
    key: 'home.embellishment.cording',
    label: 'Cording',
    group: 'Home - Embroidery & Production',
    where: 'Home - The Art of Embellishment - Cording',
    defaultSrc: '',
    shape: '1:1 square',
  },
  {
    key: 'home.embellishment.sequin',
    label: 'Sequin & Sitara',
    group: 'Home - Embroidery & Production',
    where: 'Home - The Art of Embellishment - Sequin & Sitara',
    defaultSrc: '',
    shape: '1:1 square',
  },
  {
    key: 'home.embellishment.zari',
    label: 'Zari',
    group: 'Home - Embroidery & Production',
    where: 'Home - The Art of Embellishment - Zari',
    defaultSrc: '',
    shape: '1:1 square',
  },
  {
    key: 'home.embellishment.resham',
    label: 'Resham Threadwork',
    group: 'Home - Embroidery & Production',
    where: 'Home - The Art of Embellishment - Resham Threadwork',
    defaultSrc: '',
    shape: '1:1 square',
  },
  {
    key: 'home.partnerships.retailers',
    label: 'Retailers',
    group: 'Home - Business Partnerships',
    where: 'Home - Business Partnerships - Retailers',
    defaultSrc: '',
    shape: '4:3 landscape',
  },
  {
    key: 'home.partnerships.wholesalers',
    label: 'Wholesalers',
    group: 'Home - Business Partnerships',
    where: 'Home - Business Partnerships - Wholesalers',
    defaultSrc: '',
    shape: '4:3 landscape',
  },
  {
    key: 'home.partnerships.boutiques',
    label: 'Boutiques',
    group: 'Home - Business Partnerships',
    where: 'Home - Business Partnerships - Boutiques',
    defaultSrc: '',
    shape: '4:3 landscape',
  },
  {
    key: 'home.partnerships.designers',
    label: 'Designers',
    group: 'Home - Business Partnerships',
    where: 'Home - Business Partnerships - Designers',
    defaultSrc: '',
    shape: '4:3 landscape',
  },
  {
    key: 'home.collections.sherwani',
    label: 'Sherwani Fabrics collection',
    group: 'Home collections',
    where: 'Home - Collections rail',
    defaultSrc: '',
    shape: '3:4 portrait',
  },
  {
    key: 'home.collections.jodhpuri',
    label: 'Jodhpuri collection',
    group: 'Home collections',
    where: 'Home - Collections rail',
    defaultSrc: '',
    shape: '3:4 portrait',
  },
  {
    key: 'home.collections.kurta',
    label: 'Kurta Fabrics collection',
    group: 'Home collections',
    where: 'Home - Collections rail',
    defaultSrc: '',
    shape: '3:4 portrait',
  },
  {
    key: 'home.collections.indo-western',
    label: 'Indo-Western collection',
    group: 'Home collections',
    where: 'Home - Collections rail',
    defaultSrc: '',
    shape: '3:4 portrait',
  },
  {
    key: 'home.collections.designer',
    label: 'Designer Couture collection',
    group: 'Home collections',
    where: 'Home - Collections rail',
    defaultSrc: '',
    shape: '3:4 portrait',
  },
  {
    key: 'about.hero',
    label: 'Our story photo',
    group: 'About page',
    where: 'About page - beside “Our Story”',
    defaultSrc: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85',
    shape: '4:3 landscape',
  },
];

export const slotByKey = (key: string) => SITE_IMAGE_SLOTS.find((s) => s.key === key);

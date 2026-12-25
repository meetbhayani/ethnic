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
}

export const SITE_IMAGE_SLOTS: SiteImageSlot[] = [
  {
    key: 'about.hero',
    label: 'Our story photo',
    group: 'About page',
    where: 'About page — beside “Our Story”',
    defaultSrc: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85',
    shape: '4:3 landscape',
  },
];

export const slotByKey = (key: string) => SITE_IMAGE_SLOTS.find((s) => s.key === key);

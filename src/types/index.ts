export interface FabricItem {
  id: string;
  name: string;
  code: string;
  category: 'sherwani' | 'kurta' | 'jodhpuri' | 'indo-western' | 'designer';
  categoryLabel: string;
  embroideryType: 'bead' | 'zari' | 'thread' | 'sequin' | 'cutdana' | 'multi';
  embroideryTypeLabel: string;
  baseFabric: string;
  color: string;
  colorFamily: 'ivory' | 'gold' | 'burgundy' | 'emerald' | 'navy' | 'black' | 'sandstone';
  width: string;
  suitableFor: string[];
  moq: string;
  readyStock: boolean;
  featured: boolean;
  /** Admin-chosen premium design: shows an "Exclusive" badge on the website. */
  exclusive?: boolean;
  description: string;
  artisanStory: string;
  mainImage: string;
  closeUpImage: string;
  macroImage: string;
  backsideImage: string;
  styledModelImage: string;
  images?: string[];
  /** Seamless, evenly lit repeat of the fabric for garment previews (admin-generated). */
  swatchTile?: string;
  /** Optional product demonstration video uploaded from the admin. */
  videoUrl?: string;
  /** Zero-based position of the video in the product media sequence. */
  videoPosition?: number;
  availableColors: { name: string; hex: string }[];
}

export interface CustomerEnquiry {
  id: string;
  timestamp: string;
  businessName: string;
  contactPerson: string;
  phone: string;
  email: string;
  productCode?: string;
  productName?: string;
  quantity?: string;
  enquiryType: 'fabric-price' | 'custom-jobwork' | 'wholesale-b2b' | 'swatch-kit';
  notes?: string;
  status: 'new' | 'contacted' | 'sample-sent' | 'quoted' | 'closed';
}

export interface GalleryItem {
  id: string;
  title: string;
  tag: string;
  category: 'embroidery' | 'craft' | 'styled' | 'swatch' | 'workshop';
  image: string;
  caption: string;
  aspect: 'tall' | 'wide' | 'square';
}

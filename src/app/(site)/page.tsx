import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import BrandIntro from '@/components/home/BrandIntro';
import Collections from '@/components/home/Collections';
import FeaturedDesigns from '@/components/home/FeaturedDesigns';
import Embellishment from '@/components/home/Embellishment';
import StockOrMade from '@/components/home/StockOrMade';
import Partnerships from '@/components/home/Partnerships';
import AboutBrand from '@/components/home/AboutBrand';
import Faqs from '@/components/home/Faqs';
import FinalWhatsApp from '@/components/home/FinalWhatsApp';
import { ScrollThread } from '@/components/home/motion';

export const metadata: Metadata = {
  title: {
    absolute: "Reewaj Fabrics | Premium Men's Ethnic Embroidered Fabric Supplier in Surat",
  },
  description:
    'Discover premium men’s ethnic embroidered fabrics at Reewaj Fabrics, Surat. Wholesale Sherwani, Kurta, Jodhpuri and Indo-Western fabrics for designers and manufacturers.',
  alternates: { canonical: '/' },
  openGraph: {
    title: "Reewaj Fabrics | Premium Men's Ethnic Embroidered Fabric Supplier in Surat",
    description:
      'Discover premium men’s ethnic embroidered fabrics at Reewaj Fabrics, Surat for wholesale and bulk requirements.',
    url: '/',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <div className="bg-[#F3ECE1] text-[#30241F] overflow-x-clip">
      <ScrollThread />
      <Hero />
      <BrandIntro />
      <Collections />
      <FeaturedDesigns />
      <Embellishment />
      <StockOrMade />
      <Partnerships />
      <AboutBrand />
      <Faqs />
      <FinalWhatsApp />
    </div>
  );
}

import type { Metadata } from 'next';
import { Cinzel, Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';

// Self-hosted by Next.js at build time: no render-blocking request to Google Fonts.
const cinzel = Cinzel({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-cinzel', display: 'swap' });
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});
const dmSans = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-dm-sans', display: 'swap' });

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://reewajfabrics.com').replace(/\/+$/, '');

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Reewaj Fabrics | Premium Men's Ethnic Embroidered Fabric Supplier in Surat",
    template: '%s | Reewaj Fabrics',
  },
  description:
    'Discover premium men’s ethnic embroidered fabrics at Reewaj Fabrics, Surat. Wholesale Sherwani, Kurta, Jodhpuri and Indo-Western fabrics for designers and manufacturers.',
  keywords: [
    'mens ethnic fabric',
    'mens embroidered fabric',
    'sherwani fabric supplier surat',
    'jodhpuri fabric surat',
    'zari embroidery fabric',
    'mens kurta fabric wholesale',
    'embroidery job work surat',
    'reewaj fabrics surat',
  ],
  authors: [{ name: 'Reewaj Fabrics' }],
  alternates: { canonical: '/' },
  openGraph: {
    title: "Reewaj Fabrics | Premium Men's Ethnic Embroidered Fabric Supplier in Surat",
    description: 'Wholesale men’s ethnic embroidered fabrics for Sherwanis, Kurtas, Jodhpuri suits and Indo-Western wear from Surat, Gujarat.',
    url: SITE_URL,
    siteName: 'Reewaj Fabrics',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/images/hero-atelier-bg.jpg', alt: 'Reewaj Fabrics embroidered ethnic fabrics in Surat' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Reewaj Fabrics | Men's Ethnic Embroidered Fabrics",
    description: 'Premium wholesale men’s ethnic embroidered fabrics from Surat, Gujarat.',
    images: ['/images/hero-atelier-bg.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Reewaj Fabrics',
    url: SITE_URL,
    logo: `${SITE_URL}/logo-full.svg`,
  };
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Reewaj Fabrics',
    url: SITE_URL,
  };

  return (
    <html lang="en" className={`${cinzel.variable} ${cormorant.variable} ${dmSans.variable}`}>
      {/* Public site chrome lives in (site)/layout.tsx; the admin app has its own layout. */}
      <body className="min-h-screen font-sans bg-[#FAF8F3] text-[#30241F]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c') }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd).replace(/</g, '\\u003c') }}
        />
        {children}
      </body>
    </html>
  );
}

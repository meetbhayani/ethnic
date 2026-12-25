import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Policies",
  description: "Privacy, terms, enquiry & order, shipping and returns policies for Reewaj Fabrics buyers.",
  alternates: { canonical: '/policies' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

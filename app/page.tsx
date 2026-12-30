import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection/HeroSection';
import SpooldSection from '@/components/SpooldSection/SpooldSection';
import WorkSection from '@/components/WorkSection/WorkSection';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <SpooldSection />
      <WorkSection />
    </>
  );
}

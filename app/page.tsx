import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection/HeroSection';
import InfoSection from '@/components/InfoSection/InfoSection';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <InfoSection
        title="Consulting"
        description="At the heart of Kalamos Technologies is our consulting service — where we work closely with established businesses to design, build, and maintain mission-critical applications. Whether you're scaling, modernizing, or starting fresh, we provide the technical leadership and execution your core business systems rely on."
        href="/consulting"
        images={[
          { src: "/images/onclusive-logo.jpg", alt: "Onclusive logo" },
          { src: "/images/SpaSoft-logo.jpg", alt: "SpaSoft logo" },
        ]}
        reverse={false}
      />
      <InfoSection
        title="Websites"
        description="We also help small businesses stand out online with fast, clean, and effective websites. From polished landing pages to simple branded sites, we deliver exactly what you need — no fluff, just results."
        href="/websites"
        images={[
          { src: "/images/angelo-teresi-logo.png", alt: "Dr. Angelo Teresi logo" },
          { src: "/images/airam-logo.png", alt: "Airam Apartment logo" },
        ]}
        reverse={true}
      />
    </>
  );
}

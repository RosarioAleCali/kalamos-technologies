import Navbar from "@/components/Navbar/Navbar";
import HeroSection from '@/components/HeroSection/HeroSection';
import InfoSection from '@/components/InfoSection/InfoSection';
import NewsletterSection from '@/components/NewsletterSection/NewsletterSection';
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-transparent text-black dark:text-white">
      {/* Animated background */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 animate-backgroundWave" />

      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <InfoSection
          title="Consulting"
          description="At the heart of Kalamos Technologies is our consulting service — where we work closely with established businesses to design, build, and maintain mission-critical applications. Whether you're scaling, modernizing, or starting fresh, we provide the technical leadership and execution your core business systems rely on."
          href="/consulting"
          imageUrls={["/images/onclusive-logo.jpg", "/images/SpaSoft-logo.jpg"]}
          reverse={false}
        />
        <InfoSection
          title="Websites"
          description="We also help small businesses stand out online with fast, clean, and effective websites. From polished landing pages to simple branded sites, we deliver exactly what you need — no fluff, just results."
          href="/websites"
          imageUrls={["/images/angelo-teresi-logo.png", "/images/airam-logo.png"]}
          reverse={true}
        />
        <NewsletterSection />
      </main>

      <Footer />
    </div>
  );
}

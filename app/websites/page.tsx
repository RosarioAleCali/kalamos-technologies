import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import PageLayout from "@/components/Shared/PageLayout";
import SectionHeading from "@/components/Shared/SectionHeading";
import InfoBlock from "@/components/Shared/InfoBlock";
import WorkShowcase from "@/components/Shared/WorkShowcase";

export const metadata: Metadata = pageMetadata({
  title: "Websites",
  description:
    "Custom websites designed and built for performance, accessibility, and visual impact. Explore web projects by Kalamos Technologies.",
  path: "/websites",
  keywords: [
    "Kalamos Technologies",
    "website design",
    "custom web development",
    "Next.js",
    "TailwindCSS",
    "Toronto tech agency",
  ],
  twitterDescription:
    "Explore websites crafted by Kalamos Technologies — fast, accessible, and beautifully designed.",
});

export default function WebsitesPage() {
  return (
    <>
      <PageLayout>
        <SectionHeading
          title="Websites"
          subtitle="Beautiful, responsive, and fast."
        />
        <InfoBlock text="I design and develop custom websites that are performant, accessible, and visually engaging. Whether it's a brand launch or a redesign, I create experiences that matter." />
        <WorkShowcase
          items={[
            {
              title: "Dr. Angelo Teresi",
              description:
                "Built a blazing-fast portfolio for a renowned aesthetic surgeon doctor.",
              tags: ["Next.js", "TailwindCSS", "Vercel", "SEO"],
              link: "https://drangeloteresi.com/",
            },
            {
              title: "Airam Apartment",
              description:
                "Designed and developed a modern website for a boutique rental property.",
              tags: ["Next.js", "TailwindCSS", "Vercel"],
              link: "https://www.airamapartment.it/",
            },
          ]}
        />
      </PageLayout>
    </>
  );
}

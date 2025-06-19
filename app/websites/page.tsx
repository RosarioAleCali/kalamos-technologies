import Head from "next/head";
import PageLayout from "@/components/Shared/PageLayout";
import SectionHeading from "@/components/Shared/SectionHeading";
import InfoBlock from "@/components/Shared/InfoBlock";
import WorkShowcase from "@/components/Shared/WorkShowcase";

export default function WebsitesPage() {
  return (
    <>
      <Head>
        {/* Standard meta */}
        <title>Kalamos Technologies | Websites</title>
        <meta
          name="description"
          content="Custom websites designed and built for performance, accessibility, and visual impact. Explore web projects by Kalamos Technologies."
        />
        <meta
          name="keywords"
          content="Kalamos Technologies, website design, custom web development, Next.js, TailwindCSS, Toronto tech agency"
        />
        <meta name="author" content="Kalamos Technologies" />

        {/* Open Graph */}
        <meta property="og:title" content="Kalamos Technologies | Websites" />
        <meta
          property="og:description"
          content="Custom websites designed and built for performance, accessibility, and visual impact. Explore web projects by Kalamos Technologies."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kalamos.tech/websites" />
        <meta
          property="og:image"
          content="https://kalamos.tech/images/og-image.jpg"
        />
        <meta property="og:site_name" content="Kalamos Technologies" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Kalamos Technologies | Websites" />
        <meta
          name="twitter:description"
          content="Explore websites crafted by Kalamos Technologies — fast, accessible, and beautifully designed."
        />
        <meta
          name="twitter:image"
          content="https://kalamos.tech/images/og-image.jpg"
        />

        {/* Canonical */}
        <link rel="canonical" href="https://kalamos.tech/websites" />
      </Head>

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

import Head from "next/head";
import PageLayout from "@/components/Shared/PageLayout";
import SectionHeading from "@/components/Shared/SectionHeading";
import InfoBlock from "@/components/Shared/InfoBlock";
import WorkShowcase from "@/components/Shared/WorkShowcase";

export default function ConsultingPage() {
  return (
    <>
      <Head>
        {/* Standard meta */}
        <title>Kalamos Technologies | Consulting</title>
        <meta
          name="description"
          content="Technical consulting for scalable, modern web solutions. Partner with Kalamos Technologies to build software that delivers real business results."
        />
        <meta
          name="keywords"
          content="technical consulting, software architecture, codebase modernization, Kalamos Technologies, frontend backend consulting, Vue.js, React, microservices"
        />
        <meta name="author" content="Kalamos Technologies" />

        {/* Open Graph */}
        <meta property="og:title" content="Kalamos Technologies | Consulting" />
        <meta
          property="og:description"
          content="Technical consulting for scalable, modern web solutions. Partner with Kalamos Technologies to build software that delivers real business results."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kalamos.tech/consulting" />
        <meta
          property="og:image"
          content="https://kalamos.tech/images/og-image.jpg"
        />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Kalamos Technologies | Consulting"
        />
        <meta
          name="twitter:description"
          content="Expert consulting in modern web development. From frontend rebuilds to backend microservices, Kalamos Technologies helps your software scale."
        />
        <meta
          name="twitter:image"
          content="https://kalamos.tech/images/og-image.jpg"
        />
        <meta name="twitter:creator" content="@kalamos_tech" />

        {/* Canonical */}
        <link rel="canonical" href="https://kalamos.tech/consulting" />
      </Head>

      <PageLayout>
        <SectionHeading
          title="Consulting"
          subtitle="Expert guidance, tailored solutions."
        />
        <InfoBlock text="I help businesses identify challenges, create strategies, and build scalable solutions using modern web technologies. My approach combines deep technical expertise with a strong sense of product and business impact." />
        <WorkShowcase
          items={[
            {
              title: "Onclusive",
              description:
                "Worked across a wide range of high-impact, client-facing products—many of which are key revenue drivers. I contributed to new market initiatives and architected microservices that support scalable, modern backends.",
              tags: [
                "Vue.js",
                "Flask",
                "Ember.js",
                "Ruby on Rails",
                "Fastify",
                "Microservices",
                "Codebase Modernization",
              ],
              link: "https://onclusive.com/",
            },
            {
              title: "SpaSoft",
              description:
                "Played a key role in rewriting the front-end application in React, helping modernize the platform with a focus on performance, usability, and maintainability.",
              tags: [
                "React",
                "UI/UX",
                "Front-End Architecture",
                "Codebase Modernization",
              ],
              link: "https://spasoft.com/",
            },
          ]}
        />
      </PageLayout>
    </>
  );
}

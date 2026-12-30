import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import PageLayout from "@/components/Shared/PageLayout";
import SectionHeading from "@/components/Shared/SectionHeading";
import InfoBlock from "@/components/Shared/InfoBlock";
import WorkShowcase from "@/components/Shared/WorkShowcase";

export const metadata: Metadata = pageMetadata({
  title: "Consulting",
  description:
    "Technical consulting for scalable, modern web solutions. Partner with Kalamos Technologies to build software that delivers real business results.",
  path: "/consulting",
  keywords: [
    "technical consulting",
    "software architecture",
    "codebase modernization",
    "Kalamos Technologies",
    "frontend backend consulting",
    "Vue.js",
    "React",
    "microservices",
  ],
  twitterDescription:
    "Expert consulting in modern web development. From frontend rebuilds to backend microservices, Kalamos Technologies helps your software scale.",
  twitterCreator: "@kalamos_tech",
});

export default function ConsultingPage() {
  return (
    <>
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

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import PageLayout from "@/components/Shared/PageLayout";
import SectionHeading from "@/components/Shared/SectionHeading";
import InfoBlock from "@/components/Shared/InfoBlock";
import WorkShowcase from "@/components/Shared/WorkShowcase";
import TalkCta from "@/components/Shared/TalkCta";
import Reveal from "@/components/Shared/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "Contract engineering and websites by Kalamos Technologies: front-end rebuilds, backend services, and fast sites for small businesses.",
  path: "/work",
  keywords: [
    "Kalamos Technologies",
    "contract software engineering",
    "codebase modernization",
    "custom web development",
    "Vue.js",
    "React",
    "Next.js",
    "Toronto",
  ],
  twitterDescription:
    "Contract engineering and websites by Kalamos Technologies, from front-end rebuilds to backend services.",
  twitterCreator: "@kalamos_tech",
});

const sectionHeading = "text-2xl font-semibold text-white mb-2";
const sectionIntro = "text-stone-50 mb-6";

export default function WorkPage() {
  return (
    <PageLayout>
      <SectionHeading
        title="Work"
        subtitle="Contract engineering and websites."
      />
      <InfoBlock text="Before building our own products, we worked as contract engineers inside established product teams and built websites for small businesses. This is some of that work." />

      <section className="mb-12">
        <Reveal y={10} duration={0.4} loadDelay={0.3}>
          <h2 className={sectionHeading}>Contract engineering</h2>
          <p className={sectionIntro}>
            Long-term contracts, working as part of each company&apos;s own
            engineering team.
          </p>
        </Reveal>
        <WorkShowcase
          headingTag="h3"
          loadDelay={0.4}
          items={[
            {
              title: "Onclusive",
              description:
                "Worked across a wide range of high-impact, client-facing products, many of which are key revenue drivers. Contributed to new market initiatives and architected microservices that support scalable, modern backends.",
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
              linkLabel: "Visit Onclusive",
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
              linkLabel: "Visit SpaSoft",
            },
          ]}
        />
      </section>

      <section>
        <Reveal y={10} duration={0.4} loadDelay={0.55}>
          <h2 className={sectionHeading}>Websites</h2>
          <p className={sectionIntro}>
            Sites we designed and built for small businesses.
          </p>
        </Reveal>
        <WorkShowcase
          headingTag="h3"
          loadDelay={0.65}
          items={[
            {
              title: "Dr. Angelo Teresi",
              description:
                "Built a fast portfolio site for an aesthetic surgeon.",
              note: "Since handed over to another team; the site online today is not our work.",
              tags: ["Next.js", "TailwindCSS", "Vercel", "SEO"],
            },
            {
              title: "Airam Apartment",
              description:
                "Designed and developed a modern website for a boutique rental property.",
              note: "No longer online.",
              tags: ["Next.js", "TailwindCSS", "Vercel"],
            },
          ]}
        />
      </section>

      <TalkCta loadDelay={0.8} />
    </PageLayout>
  );
}

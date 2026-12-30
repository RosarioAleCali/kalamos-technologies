import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Learn more about Kalamos Technologies — a digital agency building modern solutions in design, consulting, and web development.",
  path: "/about",
  keywords: [
    "Kalamos Technologies",
    "digital consulting",
    "web development",
    "Toronto tech agency",
  ],
  ogDescription: "Discover more about what we do at Kalamos Technologies.",
  twitterDescription:
    "Discover our mission, values, and the team behind Kalamos Technologies.",
});

export default function About() {
  return (
    <section
      className="reveal px-6 pt-28 pb-0 sm:px-10 md:px-24 max-w-4xl mx-auto text-gray-100"
    >
      <h1 className="text-4xl font-bold mb-6">About Kalamos Technologies</h1>
      <p className="text-lg leading-relaxed mb-6">
        Kalamos Technologies is a modern software consultancy dedicated to
        building and scaling revenue-critical applications. Our core strengths
        lie in full-stack development, long-term system architecture, and
        technical strategy.
      </p>
      <p className="text-lg leading-relaxed mb-6">
        We&apos;re also passionate about helping small businesses stand out
        online with fast, effective, and beautifully crafted landing pages.
        It&apos;s an area we&apos;re actively investing more time in —
        delivering sites that load instantly, look great on any device, and
        convert.
      </p>
      <p className="text-lg leading-relaxed mb-6">
        And quietly, in the background, we’ve been exploring something for
        film and TV lovers — a little side project that just might evolve into
        something worth watching.
      </p>
    </section>
  );
}

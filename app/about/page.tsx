import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { SPOOLD_APPS_STATUS } from "@/lib/spoold";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Learn more about Kalamos Technologies, a Toronto software studio building its own digital products, starting with Spoold.",
  path: "/about",
  keywords: [
    "Kalamos Technologies",
    "software studio",
    "Spoold",
    "web development",
    "Toronto",
  ],
  ogDescription: "Discover more about what we do at Kalamos Technologies.",
  twitterDescription:
    "Discover what we build at Kalamos Technologies, and why.",
});

const link = "text-primary-brand hover:underline";

export default function About() {
  return (
    <section
      className="reveal px-6 pt-28 pb-12 sm:px-10 md:px-24 max-w-4xl mx-auto text-gray-100"
    >
      <h1 className="text-4xl font-bold mb-6">About Kalamos Technologies</h1>
      <p className="text-lg leading-relaxed mb-6">
        Kalamos Technologies is a software studio based in Toronto. We design,
        build, and launch digital products of our own.
      </p>
      <p className="text-lg leading-relaxed mb-6">
        The first is <Link href="/spoold" className={link}>Spoold</Link>, an
        app for people who love movies, TV shows and physical media: a diary
        of what you watch, a collection of what you own, a watchlist and your
        lists, shared with your friends. It is live on the web.{" "}
        {SPOOLD_APPS_STATUS}
      </p>
      <p className="text-lg leading-relaxed mb-6">
        The studio grew out of years of contract engineering on
        revenue-critical applications and of building websites for small
        businesses. You can see some of that on
        our <Link href="/work" className={link}>Work</Link> page. We still
        take on the occasional project when it&apos;s a good match, so if you
        have one in mind, <a href="#contact" className={link}>get in touch</a>.
      </p>
    </section>
  );
}

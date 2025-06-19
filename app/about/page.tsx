"use client";

import Head from "next/head";
import { motion } from "framer-motion";

export default function About() {
  return (
    <>
      <Head>
        {/* Standard meta */}
        <title>Kalamos Technologies | About</title>
        <meta
          name="description"
          content="Learn more about Kalamos Technologies — a digital agency building modern solutions in design, consulting, and web development."
        />
        <meta
          name="keywords"
          content="Kalamos Technologies, digital consulting, web development, Toronto tech agency"
        />
        <meta name="author" content="Kalamos Technologies" />

        {/* Open Graph */}
        <meta property="og:title" content="Kalamos Technologies | About" />
        <meta
          property="og:description"
          content="Discover more about what we do at Kalamos Technologies."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kalamos.tech/about" />
        <meta
          property="og:image"
          content="https://kalamos.tech/images/og-image.jpg"
        />
        <meta property="og:site_name" content="Kalamos Technologies" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Kalamos Technologies | About" />
        <meta
          name="twitter:description"
          content="Discover our mission, values, and the team behind Kalamos Technologies."
        />
        <meta
          name="twitter:image"
          content="https://kalamos.tech/images/og-image.jpg"
        />

        {/* Canonical (optional for SEO) */}
        <link rel="canonical" href="https://kalamos.tech/about" />
      </Head>

      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="px-6 pt-28 pb-0 sm:px-10 md:px-24 max-w-4xl mx-auto text-gray-100"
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
      </motion.section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";
import Reveal from "@/components/Shared/Reveal";
import PhoneScreenshot from "@/components/Shared/PhoneScreenshot";
import {
  SPOOLD_APPS_STATUS,
  SPOOLD_AVAILABILITY,
  SPOOLD_NAME_MARKED,
  SPOOLD_SCREENSHOTS,
  SPOOLD_STORES,
  SPOOLD_URL,
} from "@/lib/spoold";

export const metadata: Metadata = pageMetadata({
  title: "Spoold",
  description:
    `Spoold is the app for people who love movies, TV shows and physical media. Keep a diary of what you watch, a collection of what you own, a watchlist and your lists. ${SPOOLD_AVAILABILITY}`,
  path: "/spoold",
  keywords: [
    "Spoold",
    "movie diary",
    "TV show tracker",
    "watchlist",
    "physical media collection",
    "Blu-ray collection app",
    "movie lists",
    "Kalamos Technologies",
  ],
  twitterDescription:
    `Your movies and shows, all in one place: a diary, a collection, a watchlist and your lists. ${SPOOLD_AVAILABILITY}`,
  twitterCreator: "@kalamos_tech",
});

const FEATURES = [
  {
    title: "Log what you watch",
    body: "Log a movie, a show or a single episode, rate it, and add a review if you like. Up Next keeps your place in the shows you're in the middle of.",
  },
  {
    title: "Track what you own",
    body: "My Collection keeps the movies and shows you own on disc, on tape or digitally, with their formats and their own stats.",
  },
  {
    title: "Find what to watch next",
    body: "Search and filter in Discover, save titles to your Watchlist, and see where each one is streaming. Surprise Me picks one for tonight.",
  },
  {
    title: "Watch with friends",
    body: "Follow people to fill your Feed with what they watch, plan screenings together, and build lists with them.",
  },
  {
    title: "Lists and tier lists",
    body: "Make lists and rankings, private or public, with tags and folders to keep them in order.",
  },
  {
    title: "Stats and recaps",
    body: "Pick your favourites and watch your stats and recaps add up as your diary grows.",
  },
];

const primaryButton =
  "inline-block px-6 py-3 bg-primary-brand-strong text-white font-medium rounded-md hover:opacity-90 transition";

function OpenSpooldLink() {
  return (
    <a
      href={SPOOLD_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={primaryButton}
    >
      Open Spoold on the web ↗
    </a>
  );
}

export default function SpooldPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-28 pb-16 text-white">
      {/* Hero */}
      <section className="reveal flex flex-col items-center text-center">
        <Image
          src="/images/spoold/icon.png"
          alt=""
          width={96}
          height={96}
          priority
          className="rounded-3xl shadow-xl"
        />
        <h1 className="text-4xl md:text-5xl font-bold mt-6">{SPOOLD_NAME_MARKED}</h1>
        <p className="text-2xl md:text-3xl font-semibold mt-4">
          Your movies and shows, all in one place
        </p>
        <p className="text-lg text-stone-50 mt-4 max-w-2xl">
          Keep a diary of what you watch, your collection on disc, tape and
          digital, your watchlist and your lists, and see what your friends
          are watching.
        </p>

        <div className="mt-8">
          <OpenSpooldLink />
        </div>
        <ul className="flex flex-wrap justify-center gap-3 mt-4">
          {SPOOLD_STORES.map((store) => (
            <li key={store.name}>
              {store.url ? (
                <a
                  href={store.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-4 py-2 rounded-md border border-gray-500 text-sm font-medium text-white hover:border-white transition"
                >
                  {store.action} ↗
                </a>
              ) : (
                <span className="inline-block px-4 py-2 rounded-md border border-gray-600 text-sm text-gray-300">
                  <span className="font-medium text-white">{store.name}</span> · Coming soon
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Screenshots */}
      <Reveal as="section" className="mt-16" delay={0.2}>
        <h2 className="sr-only">Screenshots</h2>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {SPOOLD_SCREENSHOTS.map((shot) => (
            <li key={shot.src}>
              <PhoneScreenshot
                {...shot}
                sizes="(min-width: 896px) 206px, (min-width: 768px) 22vw, 45vw"
              />
            </li>
          ))}
        </ul>
      </Reveal>

      {/* Features */}
      <section className="mt-20">
        <Reveal className="text-center mb-10" y={20} duration={0.5}>
          <h2 className="text-3xl font-bold">What you can do</h2>
          <p className="text-lg text-stone-50 mt-2">
            Spoold keeps what you watch, what you own and what you want to
            watch in one place.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => (
            <Reveal
              key={feature.title}
              className="p-6 rounded-2xl border border-gray-700 bg-gray-800"
              y={10}
              duration={0.4}
              delay={(index % 3) * 0.1}
            >
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="text-gray-300 mt-2">{feature.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <Reveal
        as="section"
        className="mt-20 p-8 rounded-2xl border border-gray-700 bg-gray-800 text-center"
        y={10}
        duration={0.4}
      >
        <h2 className="text-3xl font-bold">Start your diary today</h2>
        <p className="text-lg text-stone-50 mt-3 max-w-2xl mx-auto">
          Spoold is live on the web, and signing up takes a minute.{" "}
          {SPOOLD_APPS_STATUS}
        </p>
        <div className="mt-6">
          <OpenSpooldLink />
        </div>
      </Reveal>

      <p className="text-sm text-gray-400 text-center mt-10">
        {SPOOLD_NAME_MARKED} is a trademark of Kalamos Technologies Inc.
      </p>
    </div>
  );
}

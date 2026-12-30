import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';

/*
 * The hero comes in from top to bottom, each part starting as the one above
 * it settles: the logo, the name and the tagline typed out, then the
 * introduction and the buttons.
 */
const TYPING_SPEED_MS = 12;
const TITLE_START_MS = 200;
const LINE_PAUSE_MS = 120;

const TITLE = 'Kalamos Technologies';
const TAGLINE = "Building what we'd want to use";
const TAGLINE_START_MS = TITLE_START_MS + TITLE.length * TYPING_SPEED_MS + LINE_PAUSE_MS;
const INTRO_START_S = 0.7;
const BUTTONS_START_S = 0.85;

/**
 * Text that types itself in with CSS alone. The full text is in the server
 * HTML: once for assistive technology, and once split into characters that
 * each appear after their own delay.
 */
function Typed({ text, startMs = 0 }: { text: string; startMs?: number }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="typed">
        {[...text].map((char, index) => (
          <span
            key={index}
            style={{ animationDelay: `${startMs + index * TYPING_SPEED_MS}ms` }}
          >
            {char}
          </span>
        ))}
      </span>
    </>
  );
}

const HeroSection = () => {
  return (
    <section className="px-6 pt-32 pb-12 md:pt-40 md:pb-16">
      <div className="flex flex-col items-center max-w-3xl mx-auto text-center text-white">
        <div
          className="reveal"
          style={
            {
              '--reveal-y': '0px',
              '--reveal-scale': 0.85,
              '--reveal-duration': '0.5s',
            } as CSSProperties
          }
        >
          <Image
            src="/images/company-logo.svg"
            alt="Kalamos Technologies logo"
            width={160}
            height={83}
            style={{ height: 'auto' }}
            priority
            unoptimized
          />
        </div>
        <h1 className="mt-8 text-3xl sm:text-4xl md:text-5xl font-bold whitespace-nowrap">
          <span className="block">
            <Typed text={TITLE} startMs={TITLE_START_MS} />
          </span>
          <span className="block text-lg sm:text-xl md:text-2xl font-normal mt-3 whitespace-nowrap">
            <Typed text={TAGLINE} startMs={TAGLINE_START_MS} />
          </span>
        </h1>
        <p
          className="reveal text-lg text-stone-50 mt-6 max-w-xl mx-auto"
          style={
            {
              '--reveal-y': '12px',
              '--reveal-duration': '0.5s',
              '--reveal-delay': `${INTRO_START_S}s`,
            } as CSSProperties
          }
        >
          We design, build, and launch digital products.
        </p>
        <div
          className="reveal flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
          style={
            {
              '--reveal-y': '12px',
              '--reveal-duration': '0.5s',
              '--reveal-delay': `${BUTTONS_START_S}s`,
            } as CSSProperties
          }
        >
          <Link
            href="/spoold"
            className="px-6 py-3 bg-primary-brand-strong text-white font-medium rounded-md hover:opacity-90 transition"
          >
            Meet Spoold
          </Link>
          <Link
            href="/work"
            className="px-6 py-3 border border-gray-500 text-white font-medium rounded-md hover:border-white transition"
          >
            See our work
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

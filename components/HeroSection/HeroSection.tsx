import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const TYPING_SPEED_MS = 15;
const LINE_PAUSE_MS = 800;

const TITLE = 'Kalamos Technologies';
const TAGLINE = "Building what we'd want to use";
const TAGLINE_START_MS = TITLE.length * TYPING_SPEED_MS + LINE_PAUSE_MS;
/** When the typing has finished and the rest of the hero fades in. */
const INTRO_START_S = (TAGLINE_START_MS + TAGLINE.length * TYPING_SPEED_MS) / 1000;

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
              '--reveal-scale': 0,
              '--reveal-duration': '1s',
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
        <div
          className="reveal mt-8"
          style={
            { '--reveal-y': '0px', '--reveal-duration': '1.2s' } as CSSProperties
          }
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold whitespace-nowrap">
            <span className="block">
              <Typed text={TITLE} />
            </span>
            <span className="block text-lg sm:text-xl md:text-2xl font-normal mt-3 whitespace-nowrap">
              <Typed text={TAGLINE} startMs={TAGLINE_START_MS} />
            </span>
          </h1>
        </div>
        <div
          className="reveal"
          style={
            {
              '--reveal-y': '16px',
              '--reveal-delay': `${INTRO_START_S}s`,
            } as CSSProperties
          }
        >
          <p className="text-lg text-stone-50 mt-6 max-w-xl mx-auto">
            We design, build, and launch digital products.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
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
      </div>
    </section>
  );
};

export default HeroSection;

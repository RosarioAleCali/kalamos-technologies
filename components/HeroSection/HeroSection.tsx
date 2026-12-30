import type { CSSProperties } from 'react';
import Image from 'next/image';

const TYPING_SPEED_MS = 15;
const LINE_PAUSE_MS = 800;

const TITLE = 'Kalamos Technologies';
const TAGLINE = 'Where your web experience begins';
const TAGLINE_START_MS = TITLE.length * TYPING_SPEED_MS + LINE_PAUSE_MS;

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
    <section className="flex items-center justify-center min-h-[45vh] pt-24 md:pt-0">
      <div className="flex flex-col md:flex-row items-center md:items-center gap-8 w-full max-w-6xl px-4 justify-center text-center md:text-left">
        <div
          className="reveal w-48 h-48 rounded-full flex-shrink-0 content-center"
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
            width={180}
            height={93}
            style={{ height: 'auto' }}
            priority
            unoptimized
          />
        </div>
        <div
          className="reveal flex-grow min-h-[5.5rem]"
          style={
            { '--reveal-y': '0px', '--reveal-duration': '1.2s' } as CSSProperties
          }
        >
          <h1 className="text-2xl text-white sm:text-3xl md:text-4xl font-bold whitespace-nowrap">
            <span className="block">
              <Typed text={TITLE} />
            </span>
            <span className="block text-lg sm:text-xl md:text-2xl font-normal mt-2 whitespace-nowrap">
              <Typed text={TAGLINE} startMs={TAGLINE_START_MS} />
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

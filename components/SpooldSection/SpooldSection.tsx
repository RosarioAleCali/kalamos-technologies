import Link from 'next/link';
import Reveal from '@/components/Shared/Reveal';
import PhoneScreenshot from '@/components/Shared/PhoneScreenshot';
import { SPOOLD_NAME_MARKED, SPOOLD_SCREENSHOTS } from '@/lib/spoold';

const PHONES = SPOOLD_SCREENSHOTS.slice(0, 3);
/** The middle phone sits higher than its neighbours. */
const PHONE_OFFSETS = ['mt-8', '', 'mt-8'];

/** The home page's introduction to Spoold. */
export default function SpooldSection() {
  return (
    <Reveal
      as="section"
      className="w-full max-w-6xl mx-auto px-6 py-8"
      delay={0.2}
      amount={0.2}
    >
      <div className="grid md:grid-cols-2 gap-10 items-center rounded-3xl border border-gray-700 bg-gray-800 p-8 md:p-12">
        <div className="text-white space-y-6">
          <p className="text-sm font-medium uppercase tracking-wide text-gray-300">
            Our first product
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">{SPOOLD_NAME_MARKED}</h2>
          <p className="text-lg md:text-xl text-stone-50">
            Our app for people who love movies, TV shows and physical media.
            Keep a diary of what you watch, a collection of what you own, a
            watchlist and your lists, and see what your friends are watching.
          </p>
          <Link
            href="/spoold"
            className="inline-block px-6 py-3 bg-primary-brand-strong text-white font-medium rounded-md hover:opacity-90 transition"
          >
            Meet Spoold →
          </Link>
        </div>

        <div className="flex justify-center gap-3 sm:gap-4">
          {PHONES.map((shot, index) => (
            <PhoneScreenshot
              key={shot.src}
              {...shot}
              sizes="(min-width: 768px) 160px, 28vw"
              className={`w-1/3 max-w-40 self-start ${PHONE_OFFSETS[index]}`}
            />
          ))}
        </div>
      </div>
    </Reveal>
  );
}

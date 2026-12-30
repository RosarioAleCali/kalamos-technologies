import Reveal from '@/components/Shared/Reveal';

/*
 * An optional link to a booking page (Calendly or similar). It is only used
 * when it is an https URL; without it the block points at the contact form.
 */
const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
const BOOKING_URL = bookingUrl?.startsWith('https://') ? bookingUrl : null;

const primaryButton =
  'inline-block px-5 py-3 bg-primary-brand-strong text-white rounded-md hover:opacity-90 transition';

/** An invitation to get in touch about new work. */
export default function TalkCta({ loadDelay = 0 }: { loadDelay?: number }) {
  return (
    <Reveal
      as="section"
      className="mt-12 p-8 rounded-2xl border border-gray-700 bg-gray-800 text-center"
      y={10}
      duration={0.4}
      loadDelay={loadDelay}
    >
      <h2 className="text-2xl font-semibold text-white">Have a project in mind?</h2>
      <p className="text-stone-50 mt-3 max-w-xl mx-auto">
        Most of our time now goes into our own products, but we still take on
        the occasional project when it&apos;s a good match. Tell us what
        you&apos;re working on and we&apos;ll see if we can help.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
        {BOOKING_URL ? (
          <>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={primaryButton}
            >
              Book a call ↗&#xFE0E;
            </a>
            <a href="#contact" className="text-primary-brand hover:underline">
              or send a message
            </a>
          </>
        ) : (
          <a href="#contact" className={primaryButton}>
            Send a message
          </a>
        )}
      </div>
    </Reveal>
  );
}

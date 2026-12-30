import Link from 'next/link';
import ContactForm from '@/components/Footer/ContactForm';
import CurrentYear from '@/components/Shared/CurrentYear';
import { NAV_LINKS } from '@/lib/navigation';

export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-gray-200 py-10">
      <div className="flex flex-col items-center gap-8 max-w-6xl mx-auto px-4 text-center md:text-left">
        <div className="flex flex-col md:flex-row gap-6 justify-between w-full">
          {/* Column 1 */}
          <div className="flex-1 space-y-4 md:mr-16">
            <p className="text-2xl font-semibold">Kalamos Technologies</p>
            <p className="text-sm text-gray-400">
              Kalamos Technologies is a Toronto software studio. We design, build,
              and launch digital products of our own, starting with Spoold, and take
              on the occasional project for others.
            </p>
          </div>

          {/* Columns 2 and 3 grouped */}
          <div className="flex flex-col md:flex-row gap-6 flex-[2] items-center md:items-start text-center md:text-left">
            {/* Column 2 - Smaller width */}
            <div className="w-50 space-y-2">
              <h2 className="text-lg font-medium mb-2">Explore</h2>
              <nav className="flex flex-row justify-center gap-6 md:flex-col md:gap-2 text-sm">
                {NAV_LINKS.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className="hover:underline hover:text-primary-brand transition-all"
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Column 3 - Contact Form */}
            <div id="contact" className="space-y-4 scroll-mt-24">
              <h2 className="text-lg font-medium mb-2">Get in Touch</h2>
              <ContactForm />
            </div>
          </div>
        </div>

        <hr className="border-t border-gray-700 w-full mt-8" />

        <div className="flex flex-col md:flex-row justify-between items-center w-full text-xs text-gray-400 mt-4 gap-2">
          <p>&copy; <CurrentYear /> Kalamos Technologies Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:underline hover:text-primary-brand transition">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:underline hover:text-primary-brand transition">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

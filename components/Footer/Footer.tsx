import Link from 'next/link';

export default function Footer() {
  const links = ['consulting', 'websites', 'about'];

  return (
    <footer className="w-full bg-gray-900 text-gray-200 py-10">
      <div className="flex flex-col items-center gap-8 max-w-6xl mx-auto px-4 text-center md:text-left">
        <div className="flex flex-col md:flex-row gap-6 justify-between w-full">
          {/* Column 1 */}
          <div className="flex-1 space-y-4 md:mr-16">
            <h1 className="text-2xl font-semibold">Kalamos Technologies</h1>
            <p className="text-sm text-gray-400">
              Kalamos Technologies isn’t just a consulting firm — we design, build,
              and launch digital products of our own. Our mission is to empower others
              while innovating ourselves.
            </p>
          </div>

          {/* Columns 2 and 3 grouped */}
          <div className="flex flex-col md:flex-row gap-6 flex-[2] items-center md:items-start text-center md:text-left">
            {/* Column 2 - Smaller width */}
            <div className="w-50 space-y-2">
              <h2 className="text-lg font-medium mb-2">Explore</h2>
              <nav className="flex flex-col gap-2 text-sm">
                {links.map((link) => (
                  <Link
                    key={link}
                    href={`/${link}`}
                    className="capitalize hover:underline hover:text-primary-brand transition-all"
                  >
                    {link}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Column 3 - Contact Form */}
            <div className="space-y-4">
              <h2 className="text-lg font-medium mb-2">Get in Touch</h2>
              <form className="flex flex-col gap-3 text-sm w-80">
                <input
                  type="text"
                  placeholder="Name"
                  className="px-3 py-2 bg-gray-800 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-primary-brand"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="px-3 py-2 bg-gray-800 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-primary-brand"
                />
                <textarea
                  placeholder="Message"
                  rows={3}
                  className="px-3 py-2 bg-gray-800 border border-gray-700 rounded resize-none focus:outline-none focus:ring-2 focus:ring-primary-brand"
                />
                <button
                  type="submit"
                  className="self-end bg-primary-brand text-white px-4 py-2 rounded hover:opacity-90 transition"
                >
                  Send
                </button>
              </form>
            </div>
          </div>
        </div>

        <hr className="border-t border-gray-700 w-full mt-8" />

        <p className="text-xs text-gray-500 mt-4">
          &copy; {new Date().getFullYear()} Kalamos Technologies Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/metadata";

import { Analytics } from "@vercel/analytics/next";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";

import { ToastContainer } from "react-toastify";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: `${SITE_NAME} | %s`,
  },
  description:
    "Kalamos Technologies is a Toronto software studio that designs, builds, and launches digital products, starting with Spoold, the app for people who love movies, TV shows and physical media.",
  keywords: [
    "Kalamos Technologies",
    "Kalamos Technologies Inc.",
    "Alex Cali",
    "Alessandro Cali",
    "Rosario Alessandro Cali",
    "realAlexCali",
    "RosarioAleCali",
    "Toronto",
    "Web Development",
    "Spoold",
    "Next.js",
    "TailwindCSS",
    "React",
    "NextJS",
    "React Native",
    "Vue",
    "EmberJS",
    "software development",
    "software engineering",
    "movie diary",
    "watchlist tracking",
    "physical media collection",
  ],
  openGraph: {
    title: "Kalamos Technologies",
    description:
      "A Toronto software studio building digital products, starting with Spoold.",
    url: "/",
    siteName: SITE_NAME,
    images: [OG_IMAGE],
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kalamos Technologies",
    description:
      "A Toronto software studio building digital products, starting with Spoold.",
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  metadataBase: new URL(SITE_URL),
  authors: [{ name: "Kalamos Technologies Inc." }],
  creator: "Kalamos Technologies Inc.",
};

// The colour of the page background (gray-900), for the browser's own UI.
export const viewport: Viewport = {
  themeColor: "#101828",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-transparent text-black dark:text-white">
          {/* Animated background, as tall as the largest viewport to reach behind mobile browser toolbars */}
          <div className="fixed inset-x-0 top-0 h-lvh -z-10 overflow-hidden bg-gray-900" aria-hidden="true">
            <div className="absolute inset-y-0 left-0 animate-backgroundWave" />
          </div>

          <Navbar />

          <main className="relative z-10 flex-1">{children}</main>

          <Footer />
        </div>
        <ToastContainer />
        <Analytics />
      </body>
    </html>
  );
}

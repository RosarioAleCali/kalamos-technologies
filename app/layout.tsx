import type { Metadata } from "next";
import Script from 'next/script';
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Analytics } from "@vercel/analytics/next";

import Navbar from "@/components/Navbar/Navbar";
import NewsletterSection from "@/components/NewsletterSection/NewsletterSection";
import Footer from "@/components/Footer/Footer";

import { ToastContainer } from "react-toastify";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kalamos Technologies",
  description:
    "Kalamos Technologies designs, builds, and launches digital products. We empower startups and enterprises through modern web development and strategic consulting.",
  icons: {
    icon: "https://www.kalamos.tech/favicon.ico",
  },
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
    "Tech Consulting",
    "Next.js",
    "TailwindCSS",
    "Digital Strategy",
    "React",
    "NextJS",
    "React Native",
    "Vue",
    "EmberJS",
    "software development",
    "software engineering",
    "movie database",
    "watchlist tracking",
    "collection management",
  ],
  openGraph: {
    title: "Kalamos Technologies",
    description:
      "Empowering innovation through digital consulting and product development.",
    url: "https://kalamos.tech",
    siteName: "Kalamos Technologies",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kalamos Technologies",
      },
    ],
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kalamos Technologies",
    description:
      "Empowering innovation through digital consulting and product development.",
    images: ["/og-image.png"],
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
  metadataBase: new URL("https://kalamos.tech"),
  authors: [{ name: "Kalamos Technologies Inc." }],
  creator: "Kalamos Technologies Inc.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!;

  return (
    <html lang="en">
      <head>
        {/* Load reCAPTCHA v3 */}
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`}
          strategy="afterInteractive"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="relative min-h-screen w-full overflow-x-hidden bg-transparent text-black dark:text-white">
          {/* Animated background */}
          <div className="fixed top-0 left-0 w-full h-full -z-10 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 animate-backgroundWave" />

          <Navbar />

          <main className="relative z-10">{children}</main>

          <NewsletterSection />
          <Footer />
        </div>
        <ToastContainer />
        <Analytics />
      </body>
    </html>
  );
}

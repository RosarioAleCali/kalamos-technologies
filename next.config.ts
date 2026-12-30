import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
const isVercelPreview = process.env.VERCEL_ENV === "preview";

// reCAPTCHA v3 is the only third party the site loads in production.
const RECAPTCHA_SCRIPTS = "https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/";
const RECAPTCHA_FRAMES = "https://www.google.com/recaptcha/ https://recaptcha.google.com/recaptcha/";
// The comment toolbar that Vercel adds to preview deployments.
const VERCEL_LIVE = isVercelPreview ? " https://vercel.live" : "";

/*
 * The pages are prerendered, so they cannot carry a per-request nonce and
 * Next.js's inline bootstrap scripts need 'unsafe-inline'. The policy still
 * limits where scripts, frames and requests may come from or go to.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${RECAPTCHA_SCRIPTS}${VERCEL_LIVE}${
    isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""
  }`,
  `style-src 'self' 'unsafe-inline'${VERCEL_LIVE}`,
  `img-src 'self' data: blob:${VERCEL_LIVE}`,
  `font-src 'self'${VERCEL_LIVE}`,
  `connect-src 'self' https://www.google.com/recaptcha/${VERCEL_LIVE}${isDev ? " ws:" : ""}`,
  `frame-src ${RECAPTCHA_FRAMES}${VERCEL_LIVE}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Images are sized and compressed ahead of time and served as static files,
  // so the site does not depend on the host's image optimization service.
  images: {
    unoptimized: true,
  },
  // The two pages that /work replaced.
  async redirects() {
    return [
      { source: "/consulting", destination: "/work", permanent: true },
      { source: "/websites", destination: "/work", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;

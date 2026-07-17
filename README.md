# Kalamos Technologies

The official website of [Kalamos Technologies](https://kalamos.tech) — a Toronto-based studio offering technical consulting and building fast, clean websites for small businesses.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- **UI:** [React 19](https://react.dev), [Tailwind CSS 4](https://tailwindcss.com), [Motion](https://motion.dev), [Font Awesome](https://fontawesome.com)
- **Forms:** [React Hook Form](https://react-hook-form.com) with [react-toastify](https://fkhadra.github.io/react-toastify/) notifications
- **Email:** [Nodemailer](https://nodemailer.com) (contact form) and a Google Apps Script endpoint (newsletter signups)
- **Spam protection:** Google reCAPTCHA v3, verified server-side on every submission
- **SEO & Analytics:** [next-sitemap](https://github.com/iamvishnusankar/next-sitemap), Open Graph metadata, [Vercel Analytics](https://vercel.com/analytics)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Environment Variables

Create a `.env.local` file in the project root:

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | reCAPTCHA v3 site key (public, used by the client) |
| `RECAPTCHA_SECRET_KEY` | reCAPTCHA v3 secret key, used for server-side token verification |
| `EMAIL_USER` | Gmail account used to send contact form emails |
| `EMAIL_PASSWORD` | App password for the Gmail account |
| `CONTACT_EMAIL` | Recipient address for contact form submissions |
| `GSCRIPT_URL` | Google Apps Script endpoint that stores newsletter signups |

The site renders without these, but the contact and newsletter forms only work when they are set.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build (also regenerates the sitemap) |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint with ESLint |

## Project Structure

```
app/            Routes (home, consulting, websites, about, legal pages)
app/api/        API routes: contact form and newsletter subscription
components/     UI components (Navbar, HeroSection, Footer, shared blocks)
hooks/          Custom hooks (reCAPTCHA, click-outside)
lib/            Server utilities (reCAPTCHA token verification)
public/         Static assets, generated sitemaps, robots.txt
```

## Deployment

Deployed on [Vercel](https://vercel.com). Pushes to `main` trigger a production deployment; the environment variables above must be configured in the Vercel project settings.

---

© Kalamos Technologies Inc. All rights reserved.

# Kalamos Technologies

The official website of [Kalamos Technologies](https://kalamos.tech) — a Toronto-based software studio. The site presents [Spoold](https://spoold.app), our app for people who love movies, TV shows and physical media, and our contract and website work.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- **UI:** [React 19](https://react.dev), [Tailwind CSS 4](https://tailwindcss.com), CSS animations
- **Forms:** [React Hook Form](https://react-hook-form.com) with [react-toastify](https://fkhadra.github.io/react-toastify/) notifications
- **Email:** [Nodemailer](https://nodemailer.com) (contact form)
- **Spam protection:** Google reCAPTCHA v3, loaded when a visitor first focuses a form and verified server-side on every submission
- **SEO & Analytics:** generated `sitemap.xml` and `robots.txt`, Open Graph metadata, [Vercel Analytics](https://vercel.com/analytics)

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
| `NEXT_PUBLIC_BOOKING_URL` | Optional. An `https://` link to a booking page (e.g. Calendly); when set, the Work page shows a "Book a call" button |

The site renders without these, but the contact form only works when the first five are set.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint with ESLint |
| `npm run typecheck` | Type-check with TypeScript |

## Project Structure

```
app/            Routes (home, spoold, work, about, legal pages)
app/api/        API route: contact form
components/     UI components (Navbar, HeroSection, Footer, shared blocks)
hooks/          Custom hooks (click-outside)
lib/            Shared utilities (page metadata, navigation links, Spoold details, reCAPTCHA loading and token verification)
public/         Static assets
```

## Deployment

Deployed on [Vercel](https://vercel.com). Pushes to `main` trigger a production deployment; the environment variables above must be configured in the Vercel project settings.

---

© Kalamos Technologies Inc. All rights reserved.

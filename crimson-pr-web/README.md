# The Crimson PR — website

Next.js site for [thecrimsonpr.com](https://thecrimsonpr.com): a global PR and marketing studio (PR, media, influencer marketing, social, paid, LinkedIn, personal branding, podcasts and content), with media for visa and immigration applicants as one specialist service.

Stack: Next.js 16 (App Router), React 19, Bootstrap grid, Swiper, nodemailer.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # needs network access (fonts come from Google Fonts)
```

## Layout

- `src/app/` — routes: `/`, `/services`, one page per service from `[service]` (`/pr-agency`, `/influencer-marketing`, ...), `/us-visa-media`, `/global-media`, `/who-we-help`, `/our-work`, `/about`, `/insights`, `/insights/[slug]`, `/faqs`, `/contact`, plus `api/contact` and `api/subscribe`. Redirects for old URLs live in `next.config.ts`.
- `src/components/crimson/` — shared site kit (header, footer, `CrimsonShell`, `PageHero`, sliders, FAQ accordion, CTA band, hooks).
- `src/components/homes/crimson/`, `src/components/inner-pages/crimson-*/` — page components.
- `src/data/crimson-*.ts` — all page copy. A new service is one entry in `crimson-services.ts`. Case studies, testimonials and team go in `crimson-work.ts`; their sections stay hidden while the lists are empty.
- `src/styles/crimson.css` — the Crimson design system (`cr-` classes, scoped under `.cr-page`). `public/assets/css/*` is the base stylesheet it overrides.

## Email (contact form and newsletter)

`/api/contact` and `/api/subscribe` send mail over SMTP. Copy `env.contact.example` to `.env.local` for development, or set the same variables in the pm2 environment on the server. Without them the forms report that sending is unavailable.

## Deploy (VPS preview)

App directory `/var/www/crimson-pr`, pm2 process `crimson-pr` on `127.0.0.1:3010`, behind nginx (`/etc/nginx/sites-available/crimson-pr.conf`, which whitelists the live paths).

```bash
# upload the source without node_modules/.next, then on the server:
npm ci && npm run build && pm2 restart crimson-pr --update-env
```

New routes also need a matching `location` entry in the nginx config.

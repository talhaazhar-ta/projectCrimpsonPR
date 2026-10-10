# The Crimson PR — website

Next.js site for [thecrimsonpr.com](https://thecrimsonpr.com): a global PR and marketing studio (PR, media, influencer marketing, social, paid, LinkedIn, personal branding, podcasts and content), with media for visa and immigration applicants as one specialist service.

Stack: Next.js 16 (App Router), React 19, Bootstrap grid, Swiper. It ships to WordPress as a plugin (`../wordpress/crimson-pr-site`).

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # needs network access (fonts come from Google Fonts)
```

## Layout

- `src/app/` — routes: `/`, `/services`, one page per service from `[service]` (`/pr-agency`, `/influencer-marketing`, ...), `/us-visa-media`, `/global-media`, `/who-we-help`, `/our-work`, `/about`, `/insights`, `/insights/[slug]`, `/faqs`, `/contact`. Redirects for old URLs live in `redirects.ts`.
- `src/components/crimson/` — shared site kit (header, footer, `CrimsonShell`, `PageHero`, sliders, FAQ accordion, CTA band, hooks).
- `src/components/homes/crimson/`, `src/components/inner-pages/crimson-*/` — page components.
- `src/data/crimson-*.ts` — all page copy. A new service is one entry in `crimson-services.ts`. Case studies, testimonials and team go in `crimson-work.ts`; their sections stay hidden while the lists are empty.
- Links between pages use `components/crimson/SiteLink` instead of `next/link`, and files from `public/` that are written as a path in code go through `asset()` (`src/lib/asset.ts`). Both exist for the WordPress build.
- `src/styles/crimson.css` — the Crimson design system (`cr-` classes, scoped under `.cr-page`). `public/assets/css/*` is the base stylesheet it overrides.

## Forms (enquiry and newsletter)

The forms are sent by WordPress, so they appear only in the WordPress build (`formsBase` in `src/data/crimson-site.ts`): the enquiry form on `/contact`, above the booking card, and the newsletter box in the footer. The plugin receives them at `/wp-json/crimson/v1/contact` and `/subscribe` and emails them with `wp_mail()`, to the addresses set under Settings → Crimson PR Site. Everywhere else (dev, the VPS preview) the site shows no forms and every contact button opens the Calendly booking page.

The form rules live twice: `src/lib/contact-schema.ts` (browser) and `crimson-pr-site.php` (server). Change both together.

## Deploy to WordPress

thecrimsonpr.com runs this way since 2026-10-10. The full notes (settings, updates, rollback, email, what was checked at launch) are in [`../wordpress/README.md`](../wordpress/README.md).

```bash
npm run build:wordpress   # needs Node 22.18+; writes ../wordpress/crimson-pr-site.zip
```

The script exports the site as static files into the plugin's `site/` folder, writes `data.json` (redirects, form options) and zips the plugin. In `wp-admin`: Plugins → Add New → Upload Plugin, choose the zip, and replace the current version when asked.

- **Preview first.** After activation only logged-in administrators see the new site; visitors still get the old one. Tick "Show the new site to all visitors" under Settings → Crimson PR Site to go live. Untick it, or deactivate the plugin, to bring the old site back.
- The dashboard, login page and REST API are never touched. Add `?oldsite=1` to any address to reach a WordPress page while the new site is on.
- The plugin folder must stay named `crimson-pr-site`: JS, CSS, fonts and images load from `/wp-content/plugins/crimson-pr-site/site` so the web server sends them without starting WordPress.
- After going live, clear any page cache the host or another plugin keeps.

## Deploy (VPS preview)

App directory `/var/www/crimson-pr`, pm2 process `crimson-pr` on `127.0.0.1:3010`, behind nginx (`/etc/nginx/sites-available/crimson-pr.conf`, which whitelists the live paths).

```bash
# upload the source without node_modules/.next, then on the server:
npm ci && npm run build && pm2 restart crimson-pr --update-env
```

New routes also need a matching `location` entry in the nginx config. The preview is temporary; the live site runs on the client's WordPress.

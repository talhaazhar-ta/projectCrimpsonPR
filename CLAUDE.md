# The Crimson PR

Marketing site for thecrimsonpr.com. Repo: `talhaazhar-ta/projectCrimpsonPR` (note the spelling "Crimpson"). Default branch: `main`.

- `crimson-pr-web/`: Next.js 16 (App Router), React 19, TypeScript, Bootstrap grid, Swiper. Details in its `README.md`.
- `wordpress/crimson-pr-site/`: the WordPress plugin that serves the static export and emails the forms. Details in `wordpress/README.md`.

## Commands

Run from `crimson-pr-web/`:

```bash
npm ci
npm run dev              # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build
npm run build:wordpress  # Node 22.18+; writes ../wordpress/crimson-pr-site.zip
```

No `.env` is needed locally. Stop the dev server before changing dependencies.

## Releasing

**Merging to `main` does not change the live site.** The host cannot run Node and we only have `wp-admin`:

1. `npm run build:wordpress`
2. `wp-admin` → Plugins → Add New → Upload Plugin → choose `wordpress/crimson-pr-site.zip` → Install Now.
3. Choose **Replace current with uploaded**.
4. Check the pages in a real browser. The host's Imunify360 blocks scripted requests such as `curl`.

Rollback: untick "Show the new site to all visitors" in Settings → Crimson PR Site, or deactivate the plugin.

## Rules that are easy to break

- Import `Link` from `@/components/crimson/SiteLink`, never `next/link`.
- Wrap `public/` paths written in code with `asset()` from `src/lib/asset.ts`.
- Page copy lives in `src/data/crimson-*.ts`, not in components.
- Styles live in `src/styles/crimson.css` (`cr-` classes under `.cr-page`) and must work in light and dark themes.
- Form rules exist twice: `src/lib/contact-schema.ts` and `wordpress/crimson-pr-site/crimson-pr-site.php`. Change both.
- Forms only appear in the WordPress build. In dev, contact buttons open Calendly.
- The plugin folder must stay named `crimson-pr-site`.
- Old-URL redirects go in `crimson-pr-web/redirects.ts`.
- **Never present a non-client as a client.** Clients are the `clients` list in `src/data/crimson-work.ts`. In `src/data/crimson-founders.ts`, a profile of a non-client must have `independent: true`, which keeps it out of "Client features" on `/our-work`. If a profiled person becomes a client, remove that flag.
- Publish only real, verified proof: no invented results, testimonials or immigration approval claims.

## Current status (2026-11-23)

Merged to `main`:

- `/our-work#clients` shows 6 company logos with descriptions and no person names, at the client's request (2026-11-24). The `clients` list still records all 13 clients, including the people, because it decides who is a client. Boston Industries and Prismdrill were removed; tkxel, Echooo and Saqib ur Rehman were added.
- Saqib ur Rehman's Insights story is now the full text the client supplied, with no link out to Grit Daily.
- 17 founder profiles at `/insights`, from `AI_Founder_Reviews_Articles_Batch_2.docx`. The documents had no headlines or dates, so headlines were written for them and all are dated 2026-11-23. Usman Tariq and Muhammad Nabeel Shamim are clients; the other 15 are `independent`.
- Next.js upgraded from 16.2.4 to 16.4.6. `npm audit` reports 0 vulnerabilities.

Still open:

- [ ] **Re-upload the latest plugin zip in `wp-admin`.** A live check on 2026-11-23 found an earlier build: the 21 Insights stories are up, but `/our-work` shows 11 clients and 5 logos, with no DigiReps. Run `npm run build:wordpress` from current `main`, upload, then confirm `/our-work#clients` shows 6 logos (with tkxel and Echooo, without Boston Industries or Prismdrill) and no person names. Remove this item once that is checked.
- [ ] Client to confirm that the 6 companies agree to have their logos shown, and that the client features on `/our-work` (stories naming Usman Tariq, Muhammad Nabeel Shamim and others) can stay.
- [ ] Molagri funding: the two Molagri articles say $5.8M, as most sources do, but BetaKit reports $5.2M.
- [ ] Only the main claims for Databricks, Applied Compute, The Altruists, CruiseCup and RLabs were spot-checked. The other profiles are as supplied.
- [ ] Confirm usage rights for the article photos. Min Jin's photo has pale patches on the face that may be an editing flaw.
- [ ] Decide whether the Sam Bankman-Fried article belongs on a PR firm's site.
- [ ] Client to merge the domain's two SPF records in DNS and confirm form emails reach Zoho (see `wordpress/README.md`).

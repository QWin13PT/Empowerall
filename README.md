# EMPOWERALL

EMPOWERALL is a European agroecology project. It brings new generation farmers, researchers, advisors, policymakers and local communities together to co-create agroecological pathways for change.

Four Agroecology Living Labs sit inside Long-Term Socio-Ecological Research (LTSER) Platforms of eLTER RI:

- Romania — Brăila Islands
- Slovakia — Trnava
- France — Zone Atelier Plaine et Val de Sèvre
- Spain — Doñana

The project runs from September 2026 to August 2029, with 4 Living Labs in 4 countries, 13 partners from 7 countries, and 4 LTSER Platforms.

This repository is the public landing page for that project.

## The site

A single page, in English only at launch. The full website will later add Spanish, French, Romanian and Slovak; `next-intl` and the `[locale]` route segment stay in place for that. Day-by-day work is recorded in [CHANGELOG.md](CHANGELOG.md).

The page, in order:

- **Hero** — full-screen photograph, headline, and key facts
- **Challenge** and **What is needed for change?** — lock-ins, then Access, Knowledge, Networks, Voice
- **Approach** — Listen, Connect, Explore, Co-create, Learn & scale, Inform
- **Living Labs & long-term research** — dotted map of Europe with the four labs and their LTSER Platforms
- **People at the centre** — the actors the project is built with, each with its icon
- **For farmers** — teaser for the farmers' space on the full website
- **Partners** — grouped logo grids
- **Footer** — funding logos and statement, navigation, wordmark

## Still open

- Living Lab descriptions are empty. The Spain card uses a stand-in photo until the Doñana photo arrives.
- Hidden until real values exist in `src/config/site.ts`: contact email, social links, privacy and cookie pages.
- Newsletter signup (Mailchimp) waits for the account.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 (`@theme` tokens)
- next-intl
- Motion (`motion/react`)

## Scripts

```bash
npm run dev
npm run check
npm run format
npm run generate:map
```

`check` runs lint, typecheck, i18n key sync, and production build. `format` runs Prettier. `generate:map` rebuilds the committed Europe dots used by the Living Labs map.

## Where things live

- `messages/` — all user-visible copy (`en.json` is the source of truth; any other locale file must match its keys)
- `src/app/[locale]/` — the page, layout, and not-found
- `src/components/sections/` — one folder per section
- `src/config/site.ts` — site name, nav, locales, and placeholders for URL, email, and legal links

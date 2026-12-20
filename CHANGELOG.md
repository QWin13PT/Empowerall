# Changelog

All notable work on the EMPOWERALL landing page is recorded here, as one report per working day.

## [Unreleased]

### 2026-12-20

**Summary**
Applied Silvia's latest round. The missing photos are in, covering the hero, The Challenge, the Spain Living Lab and two of the Barriers cards. The funding logos now sit on a single row at one shared size, as in her reference. Every photo slot on the page now has a real image. The newsletter form is now wired to Mailchimp and only needs the account keys added in Vercel to go live.

**Done**
- **Newsletter:** subscribing now happens on the page through Mailchimp's API, so visitors stay on the site. They get a confirmation email (double opt-in) and see an in-page message: check your inbox, already subscribed, invalid email, or try again later. The button is disabled while sending, the typed email is kept after an error, and a hidden field turns away simple spam bots. Until the Mailchimp keys are set, every attempt shows "Something went wrong. Please try again later."
- **Photos:** new hero (seedling rows under hoop arches at sunrise), also used for the Spain Living Lab. The Challenge shows farmers talking in a vegetable field. Barriers › Knowledge shows a "Parque Nacional" sign in dry grassland, and Barriers › Voice a farmer checking olives. Alt text was rewritten for all five.
- **Funding & acknowledgements:** the "National funders" label is gone. All eight logos sit on one row at the same height: the Agroecology Partnership and the EU on the left, then, after a gap, AEI, ANR, the Research Council of Norway, FCT, UEFISCDI and SAS, in the order of Silvia's reference. On narrow screens they wrap. The funding statement below them is now smaller (12px) and lighter, reading as fine print while still meeting AA contrast.

**Decisions**
- The optical size balancing from 2026-12-16 is dropped in favour of one shared logo height, as Silvia asked.

**Needs attention**
- The new alt texts are written in English by us and need Silvia's review (`hero.visualAlt`, `challenge.visualAlt`, `needs.items.knowledge.imageAlt`, `needs.items.voice.imageAlt`, `livingLabs.labs.spain.imageAlt`). The Spain alt assumes the hero photo was taken in Spain, which Silvia implied by asking to reuse it there.
- The hero photo is only 1672px wide, so it may look slightly soft on large screens. A larger export would help.
- Silvia's reference shows the EU mark as "Co-funded by the European Union", but the page still uses "Funded by the European Union". It's worth confirming which wording applies; the funding statement says AGROECOLOGY is co-funded by the EU.
- Newsletter go-live needs `MAILCHIMP_API_KEY` and `MAILCHIMP_AUDIENCE_ID` set in Vercel, domain authentication (SPF/DKIM) for empowerall.eu in Mailchimp, and the Privacy Policy. The four new status messages (`newsletter.status.*`) need Silvia's review.
- Not verified: a real subscription against Mailchimp, since there are no keys yet. Only the no-keys path was tested.
- The info@empowerall.eu mailbox password was shared in a chat screenshot and should be changed.

**Technical notes**
- Images: added `hero-seedling-rows.jpg`, `challenge-farmers-briefing.jpg`, `barriers-knowledge-national-park.jpg` and `barriers-voice-olive-grove.jpg`. Removed the unused `hero.jpg` and `field-trials.jpg`. In `media.ts`, `about` is renamed to `challenge`, and `barriers.knowledge` / `barriers.voice` are new.
- Tokens: `--size-funding-logo` (2.5rem) replaces `--size-funding-logo-xl/lg/md/sm`. New `--text-caption` (0.75rem) and `--color-text-subtle` (forest-700 at 70% on white, about 4.65:1, the lightest mix that passes AA; do not lighten further), exposed as `Text` size `xs` and tone `subtle`.
- Messages: removed `footer.nationalFunders`; added `newsletter.status.{success,already,invalid,error}`. 154 keys.
- Newsletter: a server action (`src/app/actions/newsletter.ts`) calls the Mailchimp Marketing API with plain `fetch`, so no new dependency was added. The credentials are read only on the server, in `src/lib/env.ts`. `site.newsletter.action` was removed. `.env.example` lists the two variables and is the only env file allowed into git.

**Checks**
typecheck pass · lint pass · i18n pass (154 keys) · build pass · checked at 1440 and 390 in en (hero, The Challenge, Barriers cards, funding row on one line at 1440 and wrapping at 390, no horizontal overflow) · newsletter error path checked in the browser at 1440

### 2026-12-16

**Summary**
Applied Pablo's feedback as relayed by Silvia. The landing page is now English-only. It has the new Trnava and Plaine et Val de Sèvre photos, a "For farmers" teaser, People icons, all six national funder logos with the funding statement, and a footer that hides anything not yet confirmed. A newsletter banner now sits just above the dark footer, built and visible but not yet connected. The Doñana photo and the Mailchimp account are the only items from the list still waiting on Silvia.

**Done**
- **Key facts:** each figure is in the HTML once (4, 4, 13), so screen readers and text extraction no longer read "4 4" or "13 13". The count-up animation still plays.
- **Living Labs:** Trnava uses the new LTSER photo, which also replaces the Slovakia photo on the "Voice" barrier card. Plaine et Val de Sèvre uses the new rapeseed photo. On mobile the cards follow the text order: Spain, France, Romania, Slovakia. The desktop map is unchanged.
- **People at the centre:** back to the earlier two-column list with large labels and a divider above each, but each audience now shows its colour icon beside the label in place of the 01–08 numbers. The section moved from the dark green band to white so the icons read properly. On hover, each icon and label rolls up and out while a copy springs up from below (900ms spring with a slight overshoot, CSS only, off under reduced motion and on touch).
- **Our Approach:** the stacked card animation, card shadows and floating step counter are gone. On desktop the intro stays pinned on the left while the six steps scroll on the right as a plain list separated by dividers, as in People. Steps are labelled "01/06" to "06/06".
- **For farmers:** a new teaser after People, on the dark green band, with Silvia's text and a "Coming in January 2027" badge. It is not in the navigation.
- **Partners:** the ILE (Slovak Academy of Sciences) logo replaces the old one. Árvore links to arvore.pt, the University of Bucharest links to unibuc.ro, the Asociación de Agricultores Puerta de Doñana links to puertadedonana.org, and CEBC is named "Centre of Biological Studies of Chizé". On desktop the section is now split: the partner groups are on the left, and the title, intro and eLTER note stay pinned on the right (the eLTER note is a small aside on a soft sand panel, so "Partners" is the only eyebrow in that column). On mobile the title still comes first. Every partner is a white card of equal size with no shadow, including clean text cards for partners without a logo. The section is about 300px shorter.
- **Funding & acknowledgements:** two tiers. The Agroecology Partnership and EU logos come first, slightly larger. Below a "National funders" label, ANR, RCN, FCT, UEFISCDI, SAS and AEI sit in a compact grid (three per row on desktop, two on mobile), in the same order as the funding statement. Each logo links to its funder. Logo heights are balanced optically, so square marks like the SAS seal are taller than wide wordmarks like ANR and RCN. The funding statement sits below, verbatim.
- **Newsletter banner:** a full-width sprout-green band between the funding row and the dark footer, with "Subscribe for project updates." on the left and, on the right, an email field with the Subscribe button inset inside it, plus a consent line. On mobile the text and the form stack. Until a Mailchimp form URL is set, submitting does nothing.
- **Footer:** email, social links, Privacy Policy and Cookie Policy are hidden until real values exist. The language switcher is gone.
- **Buttons:** every button on the site now shows the pointer cursor on hover. Tailwind v4 had dropped it, so Subscribe, the mobile menu toggle and Back to top all showed the arrow. Disabled buttons keep the arrow.
- **Copy:** "Advisory Council for New Generation Farmers", "Living Lab" in place of AELL, "structural barriers (or lock-ins)" and "transdisciplinary research".
- **Accessibility:** the two barrier photos now have alt text. Every other image was audited, and the Living Lab, Challenge and Romania descriptions were rewritten to match what the photos show.
- **Interface-feel review:** quick, Approve, on People, For farmers and the funding row. Fixed during the review: the For farmers heading now aligns with the top of the body text, and funding logos are served at a resolution that stays sharp.

**Decisions**
- Motion exception, approved by Miguel: the People roll-up hover goes against the "no custom animation on list hovers" rule. It was kept short, interruptible, CSS-only and disabled under reduced motion. With the Approach stack removed, the page no longer uses its scroll-linked signature moment.
- The landing page launches in English only. The full website will add Spanish, French, Romanian and Slovak later. Portuguese is removed (messages, `/pt` route, language switcher). `next-intl` and the `[locale]` route stay so new locales can be added. The project rules and README are updated to match.
- National funder logos were taken from each funder's official brand page. RCN uses its "Funded by the Research Council of Norway" mark, as its guide asks of funded projects. ANR uses the short "anr" mark that its charter reserves for funded projects. SAS uses the English seal in its default grey.
- The Advisory Council sentence reads "…an Advisory Council for New Generation Farmers gives these farmers a formal voice…" to avoid repeating "new generation farmers" twice in a row.
- The new photos have new file names, so any cached copies of the old Slovakia and France photos are not served.
- The newsletter will post directly to Mailchimp's form URL, so there's no backend and no new dependency. The `info@empowerall.eu` mailbox details from IT were not used: forwarding signups to a mailbox gives no opt-in, unsubscribe or consent record.

**Needs attention**
- Doñana photo from the kick-off meeting (Silvia, next week). The Spain card uses the field-trials photo until then.
- Newsletter: once the Mailchimp account exists, put its embedded-form URL in `site.newsletter.action` and add Mailchimp's anti-spam hidden field. This must be done before launch, or the Subscribe button does nothing.
- Newsletter copy is a draft and needs Silvia's review (`newsletter.*`). A form that collects emails also needs a privacy notice under GDPR, so the Privacy Policy should exist before the form goes live.
- The `info@` mailbox password was shared in a screenshot. Ask IT to change it.
- Silvia to confirm the funder logo versions above.
- Hidden until supplied: project email, social media URLs, privacy and cookie pages.
- The Plaine et Val de Sèvre photo is only 800px wide. That is fine for the small map card, but a larger original would be better.
- Living Lab descriptions are still empty.
- Not verified: Lighthouse on a production host; reduced motion in the Animations panel.

**Technical notes**
- No new dependencies.
- Tokens: `--size-people-icon` (4.5rem); funding logo heights `--size-funding-logo-xl/lg/md/sm` (5.5 / 4.5 / 3.75 / 3rem) replace `--size-funding-logo`. Each funder's size is set in `src/content/funding.ts`.
- New `Input` UI primitive (pill, focus ring, invalid state after interaction).
- Messages: added `newsletter.*`, `farmers.*`, `footer.funders.*`, `footer.nationalFunders`, `footer.fundingStatement`, `needs.items.knowledge.imageAlt`, `needs.items.voice.imageAlt`. Removed `languages.*`, `common.language`, `common.currentLanguage`, `footer.emailPlaceholder`, `footer.socialPending`, `footer.legalPending`, `footer.euEmblemAlt`, `footer.agroecologyAlt`. Changed `approach.indexLabel` to "{current}/{total}". 151 keys.
- Removed the `ScrollStack` motion component, which is no longer used.
- Fixed: the `--duration-*` tokens never reached Tailwind, which reads `--transition-duration-*`, so `duration-slow` and similar classes silently fell back to 150ms. Aliases now connect them. As a result, the header's hide/show and colour change now run at the intended 300ms.
- Tokens: new `--ease-spring` (a damped spring sampled into CSS `linear()`, about 12% overshoot) and `--duration-spring` (900ms).
- `messages/pt-PT.json` and `LanguageSwitcher` deleted. `check:i18n` now compares any `messages/*.json` against `en.json`.

**Checks**
typecheck pass · lint pass · i18n pass (151 keys) · build pass · checked at 1580 and 390 in en (key facts read once, Living Labs order on mobile, People icons, For farmers, newsletter banner, funding row, no horizontal overflow)

### 2026-10-28

**Summary**
Funding & acknowledgements now leads with the Agroecology Partnership logo, then the EU emblem. The two placeholder funding lines are gone for now. Back to top is a button at the bottom right of the footer, on the wordmark row.

**Done**
- **Footer:** the Agroecology Partnership logo comes before the EU emblem, with a wider gap between them. “EU funding statement to be provided.” and “National funder logos to be provided.” are no longer shown. Back to top is a button at the bottom right, on the same row as the wordmark.

**Technical notes**
- Messages: removed `footer.funding` and `footer.nationalFundersPending`.

**Checks**
typecheck, lint, i18n, and build not re-run · funding row checked at desktop in en and 390 (Agroecology Partnership, then the EU emblem, wider gap, placeholder lines gone; logos stack on the phone with no overflow)

### 2026-10-26

**Summary**
The header now sits above the hero call-to-action, so that button no longer covers the bar when they overlap. The hero description reads as one paragraph in a single size. Project duration shows both dates on one line. The Spain Living Lab card sits a little to the left, with its bottom resting on the People band. Árvore and GODS now show their logos in Partners. Funding acknowledgements sit on a light row above the dark footer, so the transparent logos stay readable.

**Done**
- **Header:** resting stacking is one step above the hero button. The button still sits above the bottom viewport blur; the bar covers it when they overlap. The open mobile menu still keeps the bar above the panel.
- **Hero:** the two supporting sentences are one paragraph at the large body size. The wording is unchanged. On the facts bar, the project duration keeps both dates on one line, in the same green as the other figures, and centered on that row. The type scales with the column so the range still fits.
- **Living Labs:** on large screens the Spain card sits a little to the left, and its bottom rests on the green People band so the card reads as sitting on top of that section. The other cards stay where they were.
- **Partners:** Árvore and GODS show their logos. Each logo is the accessible name, so the bold name under those tiles is gone. GODS still links to ornitho79.org. Árvore has no site URL yet, so that tile is not a link.
- **Footer:** Funding & acknowledgements is a light row above the charcoal block. The EU emblem and Agroecology Partnership logo sit on the page background, with the funding lines under them. Contact, navigation, copyright, and the wordmark stay on the dark footer.

**Technical notes**
- Tokens: `--text-stat-range`, sized from the stat column so the duration range stays on one line; `--spacing-stat-value`, so that range sits in the same band as the other figures.

**Checks**
typecheck, lint, i18n, and build not re-run · stacking checked in the browser: the bar covers the hero button where they meet · Spain card position checked at 1440 in en · Árvore and GODS logos checked at ~1180 and 390 in en · funding row checked at ~1180 and 390 in en (light band, then the dark footer) · hero description checked at desktop and 390 in en and pt-PT (one paragraph, same size, button still in view) · duration range checked at desktop and 390 in pt-PT, and earlier at desktop, 390, and 320 in en (both dates on one line, brand green, labels aligned with the other figures, no horizontal overflow)

### 2026-10-22

**Summary**
The landing page now follows the v3 structure proposal and the partner email. Copy is updated throughout, the key facts sit directly under the hero, Living Labs absorbs long-term research, Observation is gone, and Partners is a grouped logo grid with UFZ shown beside eLTER RI. The footer always shows the EU funding emblem and the Agroecology Partnership logo.

**Done**
- **Hero:** headline is “Growing agroecology”, with only “agroecology” in the italic serif, and “New generation farmers & lasting knowledge” as a smaller sans subline. Supporting copy names Agroecology Living Labs and the LTSER Platforms. The key facts sit immediately under the photograph on the same sand as About, centred, with a container-width divider before the About copy. Duration is captioned “3 years” and LTSER Platforms “of eLTER RI”.
- **Challenge and Needs:** lock-ins wording is on the page. Needs is titled “What is needed for change?” with the revised Access, Knowledge and Voice bodies.
- **Approach:** six steps — Listen, Connect, Explore, Co-create, Learn & scale, Inform — with the v3 intro and bodies, including transdisciplinary action research and European-level policy recommendations.
- **Living Labs:** the section is now “Living Labs & long-term research / Four places with a long memory.” On large screens the map sits on the left and the copy on the right, in two equal columns with the map capped at 36rem and smaller photo cards (10rem) so neither side feels cramped. Map pins sit on the four LTSER sites (Doñana, Plaine et Val de Sèvre, Trnava, Brăila Islands); the photo cards stay in their original corners, with connectors running from each site to its card. Observation has been removed.
- **People:** Consumers sit after Local communities, matching the v3 order. People is in the header and footer navigation. The section sits on the dark forest band used by Needs, between Living Labs’ sand and Partners, which is now on the white page base.
- **Partners:** static grouped grids replace the logo marquee. Coordinator is INGENIO (CSIC-UPV). Beneficiaries include CNRS/CEBC and Árvore in place of GLOBAZ. GODS and SAS DLR appear as bold names. UFZ sits with the eLTER RI logo, labelled “UFZ (eLTER RI)”. A “Connected to eLTER RI” note follows the grids. Logo tiles are flat, with no shadow outline.
- **Footer:** “Follow EMPOWERALL”; a funding row with the EU “Funded by the European Union” emblem and the Agroecology Partnership logo; copyright “© 2026–2029 EMPOWERALL”. The footer now sits on a neutral charcoal instead of forest green, so it reads apart from the green People band.
- **Interface-feel review:** quick, Approve on the facts strip, partner grids and funding row. Count-up now keeps the final number on screen when a stat is not yet intersecting, so the second-row “4 LTSER Platforms” no longer reads as zero on small screens.

**Decisions**
- v3 settled lock-ins, the merge of Living Labs with long-term research, and the method wording (Explore, transdisciplinary action research, Inform). Those are on the live site.
- Coordinator stays in its own group and is not repeated under beneficiaries.
- GLOBAZ is replaced by Árvore, as in the partner email. The full legal name was not supplied, so the page shows “Árvore”.
- The Portuguese EU emblem lockup was not available from the Commission download centre this session, so both locales use the English “Funded by the European Union” mark; the accessible name is still translated.

**Needs attention**
- Every Portuguese string is a machine draft in impersonal European Portuguese and needs native review, including all keys added or rewritten today.
- Missing assets: logos for Árvore and Agrosmart Cluster; Árvore’s full name; a Portuguese EU funding emblem; a Spain Living Lab photo; a dedicated About photograph.
- Placeholders: six national funder logos, the required funding statement, footer email, social URLs, privacy and cookie links.
- Living Lab descriptions and the one-line Living Lab / Platform relationship remain empty, pending partner copy.
- Not verified: Lighthouse on a production host; reduced motion in the Animations panel; headline wrap at a true 320px viewport (checked around 400px in pt-PT, with no horizontal overflow).

**Technical notes**
- No new dependencies. Tokens: `--size-partner-logo`, `--size-partner-tile`, `--size-funding-logo`, `--container-map` (36rem), `--neutral-900` (#1c1c1c) with `--color-bg-footer` and `--color-border-footer` built on it; `--size-map-card` reduced from 12rem to 10rem; marquee tokens and CSS removed with the marquee.
- Messages: added `nav.people`, `approach.steps.explore.*`, `approach.steps.inform.*`, `livingLabs.research`, `livingLabs.advisoryCouncil`, `livingLabs.tagline`, `partners.connected.*`, `partners.items.arvore`, `footer.nationalFundersPending`, `footer.euEmblemAlt`, `footer.agroecologyAlt`, `footer.copyright`, `hero.facts.duration.caption`. Restored `hero.facts.platforms.caption`. Removed `observation.*`, `partners.logosLabel`, `partners.associatedNote`, `partners.advisoryPlaceholder`, `partners.items.globaz`. 142 keys, English and Portuguese in sync.
- Deviation: Count-up uses a `0px` in-view margin (`motionConfig.viewport.countUpMargin`) rather than the section reveal’s `-80px`, so numbers in the facts strip are not left at zero.

**Checks**
typecheck pass · lint pass · i18n pass (142 keys) · build not re-run after facts restyle · checked at 390 and 1440 in en (Living Labs map left / copy right on large screens; stacked on small)

### 2026-10-19

**Summary**
The mobile menu is a full-screen sand panel that slides in from the right. It uses the existing header wordmark, language control and menu button, which stay above the panel; the hamburger becomes a close icon while it is open.

**Done**
- **Mobile menu:** a full-viewport sand panel from the right. The real header sits above it (raised stacking, transparent so the sand shows through), so there is no second logo or close row. The hamburger stays white over the hero; while the menu is open it becomes a white close icon on Deep Forest so it still reads on sand. Section links use the large heading size and lift to white on hover. Escape, the header close icon, a section link, and the wordmark all dismiss it. Quick interface-feel review: Approve.

**Decisions**
- The panel exits by sliding fully back off the right edge, rather than a small offset, so it leaves the way it arrived. This is a documented departure from the usual “subtle exit” rule.

**Needs attention**
- Every Portuguese string is a machine draft in impersonal European Portuguese and needs native review.
- Not verified: reduced motion in the Animations panel; Lighthouse on a production host.

**Technical notes**
- No new dependencies, tokens, or message keys. While the menu is open the header uses `z-modal` over the panel’s `z-overlay`.
- Deviation: menu exit uses a full-width slide (`x: 100%`) with `duration.base`, not a small translate.

**Checks**
typecheck pass · lint pass · i18n pass (no message changes) · build not re-run after this pass · checked at 390 in pt-PT (open, close, existing header chrome over the panel)

### 2026-10-01

**Summary**
The header over the hero now reads in white while it is transparent, and the hero photograph lags behind the scroll. CSIC’s agreed copy for the 22 October revision is on the page. About pairs the challenge text with a photograph, and the key facts sit as a row beneath. “What needs to change?” is its own dark band of four mixed cards. Long-term Observation now has a white card on the photo that names what is monitored, without invented readings. Lock-ins framing, method wording, and merging sections 04 and 05 stay off the live site until partners decide.

**Done**
- **Header:** the wordmark, navigation, language control and menu icon are white over the hero. They return to ink and forest once the bar turns solid.
- **Hero:** a supporting line states that the Living Labs are embedded in LTSER Platforms of eLTER RI. The facts strip no longer sits under the photograph. The photograph lags by about 40% of the scroll while the hero leaves the screen, in the same way as the Verdano hero, and the crop at rest is unchanged. It stays still when reduced motion is on. Quick interface-feel review: Approve. The movement is transform only, and the photo still covers the frame while any of the hero is on screen.
- **About:** the challenge text sits beside a supporting landscape photograph, using the same rounded image card as Long-term Observation. The facts are a row below (4 Living Labs in 4 countries, 13 partners from 7 countries, 4 LTSER Platforms, Sep 2026 – Aug 2029), two-by-two on small screens. The fact numbers use Fraunces.
- **What needs to change?:** a Deep Forest band after About, with four cards in mixed rhythm — forest, Romania photo, sprout, Slovakia photo. Each card has the numbered index, title and body. Access includes farm succession.
- **Approach:** Learn & scale names eLTER observation and EU-level policy recommendations.
- **Living Labs:** each card shows the LTSER Platform name (Doñana, Zone Atelier Plaine et Val de Sèvre, Brăila Islands, Trnava). “Observe · Measure · Learn” is gone from this section.
- **Observation and People:** Observation names eLTER RI and the LTSER Platforms. A white card with a shadow sits on the photograph and lists soil, biodiversity, water, land use and farming practices, with no values. The card is hidden on small screens. People adds rural youth and consumers.
- **Partners:** the section now shows the title, intro and logo marquee. The three-column list (coordinator, beneficiaries, associated partners) is commented out until it is needed again.
- **Footer:** brand and tagline sit on the left; contact and navigation sit together on the right as two aligned columns, sharing the same top edge.
- **Terminology:** “youth-led” / “liderada pelos jovens” in the Open Graph description now uses new generation farmers. No “young farmers” remains in either locale.
- **KoM:** a static Option A sketch lives at `docs/kom/option-a.html` (nested Living Lab inside Platform, CSIC draft copy, one-line relationship left for each Platform team). It is not on the live site.
- **Interface-feel review:** quick, Approve on the needs cards, the About text-plus-image layout, and the Observation monitored card. The inner card uses `rounded-lg` so it stays concentric with the 1rem inset on the photograph. A portrait crop for the About photo was dropped because it dwarfed the copy. Unused `Eyebrow` import removed from the hero.

**Decisions**
- Lock-ins framing, the “transdisciplinary action research…” method line, and the 04/05 merge stay for the KoM. Option A is a discussion file only.
- Coordinator is listed in its own group, not repeated under beneficiaries.
- Project dates use `month: short` + `year` per locale (`Sep 2026 – Aug 2029` in English) rather than a count of years.
- The needs eyebrow “The barriers” / “As barreiras” is a draft with no source copy, so it can later become “lock-ins” from messages only.
- Photo cards in the needs band reuse the Romania silo and Slovakia trial photographs. They are decorative (`alt=""`); the titles carry the meaning.
- About uses a landscape photograph sized to sit with the copy, not a portrait crop or a full half-width of the band.
- The partner group columns stay in the code, commented out, so they can be restored without rewriting the list.
- The Observation overlay lists what is monitored, not sample sensor readings, so the page does not invent project data.
- The hero parallax is a second scroll-linked effect, alongside the Approach stack. It only moves the photograph.

**Needs attention**
- Every Portuguese string is a machine draft in impersonal European Portuguese and needs native review, including all keys added today and the drafted `needs.eyebrow` and `observation.monitored.*`.
- Partner-pending at the KoM: lock-ins framing, method wording, merge of Living Labs and long-term observation.
- Confirm with CSIC: the five monitored dimensions on the Observation card (soil, biodiversity, water, land use, farming practices).
- Missing assets: logos for INGENIO (CSIC-UPV), CEBC / INRAE, GODS, SAS DLR and AGROSMART CLUSTER; a Spain Living Lab photo; a dedicated About photograph (the France Living Lab aerial is used for now).
- Missing copy: Living Lab descriptions; the one-line Living Lab / Platform relationship for Option A (CSIC, CEBC, UB and SCDA, ILE).
- Placeholders to replace: `site.url`, footer email, social URLs, privacy and cookie links, the EU emblem, the funding statement, and the advisory panel names.
- Funding acknowledgement rule (Agroecology Partnership, EU emblem, six national funders) still has no owner.
- Not verified: Lighthouse on a production host; production `next build` failed this session on Google Fonts under Turbopack (`next/font/google` resolve), not on the copy changes. The hero parallax was measured from scroll position, not replayed in the Animations panel.

**Technical notes**
- Tokens: `--color-text-on-media` (white), `--color-surface-inverse` (forest-700), `--color-surface-highlight` (sprout-200), `--color-image-outline-inverse` (white at 10%), `--spacing-glass-card` (16rem). Section gained an `inverse` tone. No new dependencies. Partner group columns are commented out in `Partners.tsx` so they can be restored in place. Hero drift lives in `motionConfig.parallax.heroDrift` (`40%`). No new message keys.
- Messages: added `hero.distinctive`, `hero.facts.platforms.*`, `hero.facts.duration.range`, `livingLabs.labs.*.platform`, `people.actors.ruralYouth`, `people.actors.consumers`, `partners.groups.*`, `partners.associatedNote`, `partners.advisoryPlaceholder`, `needs` (eyebrow, title, items), `challenge.visualAlt`, `observation.monitored` (title, items). Moved `challenge.needsTitle` / `challenge.items.*` into `needs`. Removed `hero.facts.countries.*`, `hero.facts.duration.caption`, `livingLabs.process.*`. Coordinator label is now INGENIO (CSIC-UPV). 141 keys, English and Portuguese in sync.

**Checks**
typecheck pass · lint pass on the hero parallax files · i18n not re-run (no message changes) · build not re-run (still the earlier Turbopack Google Fonts failure) · hero parallax checked at 390 and at the desktop window in pt-PT

### 2026-09-30

**Summary**
The landing page went from an empty repository to a complete, bilingual (English and Portuguese) single page in one day. The foundation, all seven sections from the copy, consortium photography, and a polish pass on the header, footer and typography are done. Living Labs now sits on a dotted Europe map, and the partner logos that exist loop in a strip inside Partners. What remains is mostly content: Portuguese review, a few missing assets, and real contact and legal links.

**Done**
- **Foundation:** Next.js 16 app with Tailwind v4 design tokens, English at `/` and Portuguese at `/pt`, per-language metadata, sitemap and robots, a Motion animation setup, and a set of reusable UI building blocks.
- **Page sections:** Hero with key facts, Challenge, Approach, Living Labs, Observation, People, and Partners, in the order of the copy. English is taken verbatim from `/docs/copy`.
- **Partners:** a full-width logo strip on the page background, under the introduction. It loops, pauses on hover and focus, and stays still when reduced motion is on. There is no name-card grid. Only partners with a logo appear.
- **Living Labs:** a dotted map of Europe, centred and capped at the narrow width. Coastlines and borders follow the real country shapes (Italy and the Balkans included; the UK, Ireland and the Nordic countries are left out, since there is no Living Lab there), with Romania, Slovakia, France and Spain in coral. “Observe · Measure · Learn” sits at the top right of the section, above the map. On large screens each photo card sits beside its country, linked by a short line to a small pin; the cards show the country name only. On smaller screens the map is full width and the cards sit in a two-column grid below it.
- **Hero:** full-screen consortium photograph under a light top-to-bottom scrim. The headline is left-aligned on the standard display size, with `future` / `futuro` set in italic Fraunces as the accent. The “Discover the project” button stacks above the bottom frost (`z-sticky`) so it stays sharp.
- **Photography:** consortium photos for the hero, Observation, and the Living Lab cards. In Observation the photograph sits on the left and the text on the right.
- **Typography and colour:** Inter for body text, Sora for headings and interface, Fraunces only for accents. The page base is white; the footer sits on Deep Forest with its own inverse colours.
- **Header:** fixed at the top. On the landing page it is transparent over the hero with light controls, hides when scrolling down and comes back solid when scrolling up. Other pages get a solid bar. No bottom border. The logo scrolls back to the top on the landing page and goes home from anywhere else. The language control shows `EN` / `PT` and opens a list of full language names.
- **Footer:** an oversized wordmark built from the logo letterforms, sized fluidly and cleared above the bottom screen blur so no letters are cut off.
- **Screen-edge blur:** a soft frosted fade at the bottom of the viewport as content scrolls off. It never blocks clicks and is removed for users who ask for reduced transparency.
- **Smooth scrolling:** Lenis, which keeps native sticky behaviour, pauses while the mobile menu is open, and turns off under reduced motion.
- **Favicon:** the browser tab uses `src/app/favicon.ico`.
- **Accessibility and quality:** skip link, one `h1`, labelled sections, 44px touch targets, visible focus rings, `lang` on the language names, the Approach steps exposed to screen readers once rather than twice, and client components receiving only the translations they need.
- **Interface-feel review:** full pass, verdict Approve, followed by quick passes on each later change, including the Living Labs map and the partner logo strip (quick, Approve). The photo outline was left off the logos, because it would frame the empty padding around each mark.

**Decisions**
- Inter for body text departs from the moodboard, which names Sora for captions and technical text. It was requested as the reading face; Sora stays for display and interface.
- The header's hide and show is a plain CSS transition, not a Motion animation, so it does not count against the motion budget.
- The hero CTA uses `z-sticky` (same layer as the header) so it paints above the frost. `isolate` on the hero frame was removed so that z-index can reach the overlay.
- The Spain Living Lab reuses the France trial photo until a Spain photo is supplied.
- Social icons are small inline SVGs because the icon library (`lucide-react` 1.x) no longer ships brand logos.
- Coral is never used for small text, because it fails AA contrast. Primary buttons are forest on sand. On the Living Labs map, coral is used at a large enough size (filled country dots) that the pairing with sand holds.
- The Spain Living Lab card sits `bottom-end` of its pin, not `bottom-start`, so it stays on the peninsula at 1024px instead of overflowing the left edge.
- The Europe dots are generated once with `dotted-map` and committed; the package is a devDependency and does not ship to the browser.
- The logo SVG keeps its original green (`#0A5825`); the theme's forest token is `#0E582D`.

**Needs attention**
- Every Portuguese string is a machine draft in impersonal European Portuguese and needs native review, including the updated `livingLabs.mapLabel`.
- Missing assets: logos for CSIC / INGENIO, CEBC / INRAE, GODS, SAS DLR and AGROSMART CLUSTER. Those five are not on the page until a logo is added. Also missing: a Spain Living Lab photo. `eapa.png` and `university-of-bucharest.webp` are in the partners folder but are not used (`eapa` is not one of the 13 partners; the WebP repeats the Bucharest PNG).
- Missing copy: the Living Lab descriptions (`livingLabs.labs.*.description`) are empty.
- Placeholders to replace: `site.url`, footer email, social URLs, privacy and cookie links, the EU emblem, and the funding statement.
- Not verified: Lighthouse on a production host, replaying the animations at 10% speed, the logo strip under reduced motion, the screen-edge blur in Firefox on Windows, inverse text contrast over the lightest parts of the hero photo, headline wrapping at 320px, and a real inner page (none exists yet).
- Lint warning: `Eyebrow` is imported but unused in `Hero.tsx`.

**Technical notes**
- Dependencies: `next-intl` (translations), `motion` (animation), `lenis` (smooth scrolling), `clsx` and `tailwind-merge` (class merging), `lucide-react` (icons), `class-variance-authority` (component variants); dev: `dotted-map` (Europe dot generation only), `prettier`, `prettier-plugin-tailwindcss`. Fonts load through `next/font/google` (Sora, Fraunces, Inter, with `latin-ext` for Portuguese).
- Tokens: forest, sand, clay, coral, and sprout palettes; semantic colours including an inverse set for the footer; map colours (`--color-map-dot`, `--color-map-dot-active`); the type scale (`display-*`, `heading-*`, `body-*`, `eyebrow`, `stat`, `wordmark`); section spacing, header height, and hit-area spacing; `--size-map-card` / `--spacing-map-card` and `--spacing-map-pin`; the logo strip (`--spacing-marquee`, `--size-marquee-logo`, `--duration-marquee`, `--mask-marquee`); radii, layered shadows, motion durations and easings, press scale `0.96`; `--background-image-hero-scrim`; the screen-edge blur set (`--size-viewport-blur`, `--spacing-viewport-blur`, `--blur-viewport-1` to `-8`).
- Messages: `meta`, `common`, `languages`, `nav`, `footer`, `notFound`, `hero`, `challenge`, `approach`, `livingLabs`, `observation`, `people`, `partners` (124 keys, English and Portuguese in sync). `partners.logosLabel` names the logo strip. `livingLabs.mapLabel` describes the dotted map. Removed `partners.coordinatedBy` and `partners.logoMissing`.
- Scripts: `typecheck`, `check:i18n`, `check`, `format`, `generate:map`. Package manager is npm.

**Checks**
typecheck pass · i18n pass (124 keys) · lint and build not re-run after the logo strip, the Living Labs process-line move, or the Observation swap · checked in pt-PT: the process line sits at the top right of Living Labs, and the Observation photograph is on the left at 1440 with the text stacked above it at 390 (English not rechecked; the locale cookie stayed on Portuguese)

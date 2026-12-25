# TODO: placeholders to replace before launch

Every placeholder in the code carries a `TODO(tag)` comment. Search for a tag
(for example `grep -rn "TODO(moonbase)" src public`) to find each one.
This list grows as each page is built.

## Domain and contact
- [x] Domain: windwardaudio.ca (`SITE.url` in `src/config/site.ts`, `public/robots.txt`).
- [x] Support email: general@windwardaudio.ca (`src/config/site.ts`).
- [ ] `TODO(social)`: real YouTube / Instagram / Bluesky URLs, or remove unused ones. In `src/config/site.ts`, shown in the footer.

## Store (Moonbase)
- [ ] `TODO(moonbase)`: Moonbase storefront URL in `src/config/store.ts`.
- [ ] `TODO(moonbase)`: product IDs for VACANCY, LIGHT SEEKER and DUNGEON CRAWLER in `src/config/store.ts` (placeholders now; one ID each, since one installer holds the instrument and its FX. Add separate IDs if the FX editions are sold on their own). WORLDBUILDER and Lite later.
- [ ] `TODO(moonbase)`: confirm the storefront API method names (`add_to_cart`, `checkout`) against Moonbase's docs, in `src/scripts/store.ts`.
- [ ] `TODO(moonbase)`: uncomment the Moonbase script in `src/layouts/BaseLayout.astro` and set `STORE.enabled = true`.
- [ ] `TODO(price)`: prices for VACANCY, LIGHT SEEKER and DUNGEON CRAWLER in `src/config/store.ts` (US$49 placeholders, shown nowhere until a product's `onSale` is true).
- [ ] Release: set a product's `onSale: true` in `src/config/store.ts` (status becomes "Available now" and its page gets a Buy button), then `npm run og`. See README → "Releasing a product".
- [ ] WORLDBUILDER (later): its price (US$89 / intro US$59 placeholders), Lite, and Buy buttons were taken off its page while it is in development.

## Media
- [ ] `TODO(audio)`: replace `public/audio/placeholder-01…04.mp3` (synthesised tones) with real demos, then regenerate waveform peaks (`npm run audio:placeholders` shows how; adapt it to the real files).
- [x] A sample of every instrument (91, about 20 seconds each) on the VACANCY, LIGHT SEEKER and DUNGEON CRAWLER pages: `public/audio/samples/`, listed in `src/data/samples.json`, played by `SampleButton`. To replace one, swap the MP3 and keep its file name.
- [ ] `TODO(audio)`: WORLDBUILDER's 26 Places still cycle four placeholder tones.
- [ ] `TODO(images)`: the painted atmosphere scenes (`src/assets/art/atmosphere-*.webp`) now only stand in on About (the maker's photo) and the 404 page.
- [x] Open Graph images (1200×630) for home and the three product pages, from the product art (`npm run og`). Other pages use `default.jpg` (the logo).

## WORLDBUILDER page (`src/data/worldbuilder.ts`), in development
- [ ] `TODO(video)`: trailer YouTube ID (`TRAILER.youtubeId`). Until set, the trailer shows "coming soon".
- [ ] `TODO(specs)`: confirm system requirements, especially tested hosts and installed size.
- [ ] `TODO(copy)`: feature wording and FAQ answers (facts follow the plugin's README).
- [x] Real WORLDBUILDER screenshots (from the plugin repo's own pixel-interface captures, in `public/images/worldbuilder/`).
- [ ] Decide: the brief said 27 Places; the plugin has 26 (the 27th icon is the empty slot). The site says 26.

## About page (`src/pages/about.astro`)
- [ ] `TODO(copy)`: the story, and who makes it, in your own words. Your name is left as `[your name]` on purpose.
- [ ] `TODO(images)`: a photograph of the maker or the recording space (a painted forest stands in).
- [ ] `TODO(copy)`: anything more to say about LJP Records.

## Products page
- [ ] `TODO(copy)`: products intro.

## VACANCY, LIGHT SEEKER and DUNGEON CRAWLER (`src/data/products.ts`)
- [ ] `TODO(copy)`: product copy, features and FAQ are drafted from each repo's README, CHANGELOG and docs (read 2026-12-07); read them through.
- [ ] Confirm requirements: macOS 10.15+ and universal (Apple Silicon + Intel) come from each repo's CMake settings; "Tested in Logic Pro and GarageBand" from the READMEs. Disk space and memory are not stated anywhere yet.
- [ ] VACANCY also builds a standalone app; the site doesn't mention it, since it isn't clear the installer ships it.
- [ ] VACANCY's FAQ says songs and presets move between Mac and Windows (from its Windows CHANGELOG). Add the same answer to the other two once their Windows builds do this.
- [ ] Windows status is "coming soon" on every page, although VACANCY's repo already has a Windows 1.0.0 build. Change the requirement lines in `requirementsFor` when it ships.
- [ ] `TODO(images)`: images are the repos' own renders and captures (`src/assets/products/SOURCES.md`). Replace with final key art if wanted, and re-capture when an interface changes.
- [ ] A licence credit for the public-domain orchestral samples (LIGHT SEEKER's brass and woodwinds, VACANCY's flute and clarinet) is not on the site: the library is CC0 and needs none, and the site names no third-party brands. Add one to `/legal/licences` if you'd like to credit it anyway.

## Support, account and legal
- [ ] `TODO(copy)`: confirm every support answer (`src/pages/support.astro`): installer steps, activations per licence, moving a licence, offline activation steps, refund policy, reply time. The Activation and Offline activation sections stay hidden until `STORE.enabled` is true.
- [ ] `TODO(moonbase)`: embed the customer portal on /account (`mountAccountPortal` in `src/scripts/store.ts`).
- [ ] `TODO(legal)`: have a lawyer review the six legal pages (`src/pages/legal/`): Terms, Privacy, Cookies, Refunds, EULA, Licences. They are full drafts now, still marked "DRAFT – to be replaced after legal review". Update Privacy and Cookies when analytics, the newsletter and Moonbase are connected.
- [ ] `TODO(legal)`: the business mailing address (`mailingAddress` in `src/config/site.ts`). Ontario's Consumer Protection Act asks online sellers to show it before a sale. It appears on Terms and Support once filled in.
- [ ] `TODO(legal)`: confirm the refund policy (drafted as 14 days, no questions asked, in `src/pages/legal/refunds.astro`, the support page and the WORLDBUILDER FAQ).
- [ ] `TODO(legal)`: EULA: the number of computers per licence (drafted as [three]) and the update promise (drafted as free updates within a major version).
- [ ] `TODO(moonbase)`: before the store opens, confirm whether Moonbase is merchant of record, what it collects, and which cookies its storefront sets. Link its privacy policy from Privacy. If it sets cookies that are not strictly necessary, list them on /legal/cookies and ask for consent before they are set (no banner is needed today: the site sets none).

## Copy
- [ ] `TODO(copy)`: home: hero sub-line (`src/pages/index.astro`).
- [ ] `TODO(copy)`: sign-up blurb (`src/components/SignupForm.astro`).

## Sign-up
- [x] The launch list posts to Web3Forms (same access key as the LJP Records contact form), subject "Windward Audio launch list", with the email and the plug-ins ticked, a honeypot, and a no-JS fallback (`/thanks`). The provider is set in ONE place, `src/config/signup.ts`; Privacy names it.
- [ ] Test one sign-up on the live site from your own browser: Web3Forms blocks cloud machines with a bot check, so it could not be submitted from the build session. Check that it arrives in the LJP inbox with the subject "Windward Audio launch list".
- [ ] `TODO(signup)`: move to a privacy-friendly email-list service before the list grows (double opt-in, an unsubscribe link and our contact details in every email, and a record of when each person signed up, as Canada's anti-spam law expects). Change `src/config/signup.ts` and `/legal/privacy`. Until then, each launch email must be sent by hand with an unsubscribe note, and the sign-up emails are the consent record.

## Analytics
- [ ] `TODO(analytics)`: choose a privacy-friendly, cookieless provider and paste its script where marked in `src/layouts/BaseLayout.astro`, then name it in the privacy policy.

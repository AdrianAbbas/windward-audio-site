# windward-audio-site

The website for **Windward Audio** (a business name of LJP Records Inc., Ontario, Canada).
*Instruments for places that don't exist.*

Built with [Astro](https://astro.build) as a fully static site, using plain CSS with custom properties and very little client-side JavaScript. It deploys to Cloudflare Pages.

> This repository contains only the website. Plugin source code, samples and build files never belong here (`.gitignore` blocks the common ones).

## Run it locally

You need Node.js 20 or newer (22 recommended).

```bash
npm install
```

```bash
npm run dev
```

Then open <http://localhost:4321/styleguide>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with live reload |
| `npm run build` | Builds the static site into `dist/` |
| `npm run preview` | Serves the built `dist/` locally, the closest thing to production |
| `npm run check` | Type-checks `.astro` and `.ts` files |
| `npm run audio:placeholders` | Regenerates the placeholder demo audio and waveform peaks (needs `ffmpeg`) |
| `npm run art` | Re-renders the painted artwork into `src/assets/art/` (needs Playwright, see below) |
| `npm run og` | Re-makes the Open Graph images in `public/og/` from the product art |

## Pages

| Path | Realm | What it is |
| --- | --- | --- |
| `/` | house (+ each product's realm) | Home: three doors (VACANCY, LIGHT SEEKER, DUNGEON CRAWLER), a band per plug-in, the launch list, WORLDBUILDER as a small "In the workshop" teaser |
| `/products` | house (+ realms) | The three plug-ins, then WORLDBUILDER "In development" |
| `/vacancy` | vacancy | VACANCY and VACANCY FX: ten empty buildings, twenty instruments |
| `/light-seeker` | radiant | LIGHT SEEKER and LIGHT SEEKER FX: 31 places in a sunlit realm |
| `/dungeon-crawler` | dungeon | DUNGEON CRAWLER and DUNGEON CRAWLER FX: forty places in a dark realm, with Warmth, Grit, Air and Mono |
| `/worldbuilder` | sci-fi (fantasy touches) | In development: the 26 Places, features, screenshots, requirements, FAQ. No price or store buttons yet |
| `/thanks` | house | Where the sign-up lands without JavaScript (not indexed) |
| `/about` | fantasy (candlelit) | The story, who makes it, sounds recorded by hand, LJP Records |
| `/support` | house | Installation, activation, offline activation, refunds, requirements, contact |
| `/account` | house | Placeholder for the Moonbase customer portal (not indexed) |
| `/legal/terms`, `/legal/privacy`, `/legal/cookies`, `/legal/refunds`, `/legal/eula`, `/legal/licences` | house | Full drafts, marked "DRAFT – to be replaced after legal review" |
| `/404` | threshold | "This place doesn't exist… yet." |
| `/styleguide` | house | Internal design reference (not linked, not indexed) |

The three plug-ins' content (places, instruments, editions, features, requirements, FAQ) lives in `src/data/products.ts`, laid out by `src/components/ProductPage.astro`; WORLDBUILDER's in `src/data/worldbuilder.ts`. Whether a product says "Coming soon" or "Available now" (with a Buy button) is one line in `src/config/store.ts` (see "Releasing a product" below). Product art comes from each plug-in repo's own renders and captures (see `src/assets/products/SOURCES.md`); `npm run og` makes the Open Graph images from it. The plug-ins have their own realms (`vacancy`, `dungeon`, `radiant` in `src/styles/realms.css`), used on their pages, cards and home-page bands.

`public/_redirects` sends the old `/liminal` address to `/vacancy` (301).

## Quality checks

At the last check (2026-12-07) home, `/products` and the three product pages scored 91–100 for Lighthouse performance and 100 for accessibility, best practices and SEO, on mobile and desktop, with no automated accessibility (axe) violations and no horizontal scrolling at phone width. To re-check after changes:

```bash
npm run build && npm run preview
```

```bash
npx lighthouse http://localhost:4321/ --view
```

(`/account` and the 404 page score lower on SEO only because they are deliberately set to `noindex`.)

## How the design system works

**One house, many realms.**

- **The house** (`src/styles/tokens.css`, `src/styles/base.css`) holds what every page shares: type scale, spacing, motion, buttons and the base elements.
- **Realms** (`src/styles/realms.css`) are themes made of CSS custom properties, chosen with `data-realm` on `<body>`. `house` is the logo's palette (ink, night, cream, ember, gold, teal) and is used by every main page, and by the nav and footer everywhere. Product pages keep their own (`scifi`, `vacancy`, `dungeon`, `radiant`). Pages pick theirs through the layout, e.g. `<BaseLayout realm="fantasy">`. A realm can also be set on any element, which is how `/styleguide` shows realms side by side.
- **Contrast**: `/styleguide` reads `realms.css` at build time and shows WCAG AA ratios for every realm. If you change a colour, check that page.
- **Fonts** are open-licensed (SIL OFL) and self-hosted, bundled from npm by `src/styles/fonts.css`: Fraunces (display), Instrument Sans (body) and IBM Plex Mono (sci-fi labels).
- **Motion** lives in `src/styles/motion.css` (plus about 1.5 KB of JS in `src/scripts/motion.ts`): cross-document View Transitions between pages (the nav holds still, product art morphs into its hero), scroll reveals that play once, and a few ambient layers on the later product pages (`.ambient` in the layout). Hover answers with colour and edges, never movement. Only `transform` and `opacity` animate; it all pauses in a hidden tab, stops with the footer's "Pause motion" button, and turns off under `prefers-reduced-motion`. Audio never autoplays.
- **Pixel art** belongs to WORLDBUILDER surfaces only (`src/components/art/TinyPlanet.astro`). Never use it in site chrome.

**Artwork.** The home hero and the teaser scenes are painted in code: SVG with filters (fractal clouds, haze, mist, bloom) in `scripts/art/`. `npm run art` renders them once, using a headless browser, into WebP sources in `src/assets/art/`, and Astro serves them as responsive AVIF/WebP. Visitors download a small image (the hero is about 25 KB as AVIF), never the filters. To change the art, edit `scripts/art/*.mjs` and run `npm run art`. It needs Playwright with Chromium (`npm i -D playwright` then `npx playwright install chromium`). Real artwork can replace any of these files directly.

Key components:

- `src/components/AudioPlayer.astro`: an accessible demo player. It loads nothing until play is pressed, plays one demo at a time, and draws an optional waveform from `src/data/audio-peaks.json`.
- `src/components/store/*`: Buy, Add to cart and Download Lite buttons (see Moonbase below).
- `src/components/SiteNav.astro` and `SiteFooter.astro`: these respond to their container width, not the screen width.

## Deploy to Cloudflare Pages

The site is static, so Cloudflare only needs to run the build and serve `dist/`.

1. Push this repository to GitHub (or GitLab).
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git** and pick the repository.
3. Use these build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION` = `22`
4. Deploy. Every push to `main` then redeploys, and pull requests get preview URLs.
5. Add your custom domain under **Custom domains**, then update `SITE.url` in `src/config/site.ts` and the sitemap line in `public/robots.txt`.

`public/_headers` sets security headers and long-term caching for hashed assets on Cloudflare Pages.

To deploy from your machine instead (optional; use your Cloudflare Pages project's name if it differs):

```bash
npm run build
```

```bash
npx wrangler pages deploy dist --project-name windward-audio-site
```

## Enabling Moonbase

Payments, licence keys and downloads will run through Moonbase's embedded storefront. Everything is prepared but switched off.

1. **Config**: in `src/config/store.ts`, set `moonbaseAccountUrl` and the product IDs (VACANCY, LIGHT SEEKER, DUNGEON CRAWLER; WORLDBUILDER later).
2. **Script**: in `src/layouts/BaseLayout.astro`, uncomment
   `<script type="module" src="https://assets.moonbase.sh/storefront/moonbase.js"></script>`
   (move it out of the HTML comment it sits in).
3. **Switch on**: set `enabled: true` in `src/config/store.ts`.
4. **Check the API**: `src/scripts/store.ts` calls `Moonbase.add_to_cart(productId)` and `Moonbase.checkout()`. Confirm those names and arguments against Moonbase's storefront documentation and adjust them there if needed. It is the only file that talks to Moonbase.
5. **Customer portal**: the `/account` page holds the placeholder where the Moonbase customer portal will be embedded.

While the store is off, store buttons show a polite "The store opens soon" note instead. The Activation and Offline activation answers on `/support` appear only once `STORE.enabled` is true.

### Releasing a product

Each product has one entry in `src/config/store.ts`. Set its `onSale: true` and, everywhere on the site, its status changes from "Coming soon" to "Available now" and its page shows a Buy button (with its `price`). Check the `price` (marked `TODO(price)`) first, re-run `npm run og` so the share image's status line matches (it says "Coming soon · Mac and Windows"), and switch Moonbase on as above so Buy actually sells.

## Sign-up

The launch-list form (`src/components/SignupForm.astro`) posts to **Web3Forms**, which emails each sign-up (email, and the plug-ins ticked) to the LJP Records inbox. The endpoint, the hidden fields (access key, subject "Windward Audio launch list") and the no-JavaScript thank-you page are set in ONE place, `src/config/signup.ts`. With JavaScript the form posts in the background and shows the result in a live region; without it the browser posts normally and Web3Forms redirects to `/thanks`. A hidden `botcheck` honeypot stops simple bots.

To move to an email-list service later (double opt-in, unsubscribe links, a stored consent record), change `endpoint` and `fields` in `src/config/signup.ts`, keep or map the field names (`email`, `plugins`, `plugin_*`), and update `/legal/privacy` (it names the provider from the same config).

## Analytics

There are no trackers and no cookies. A commented placeholder in `src/layouts/BaseLayout.astro` marks where a privacy-friendly, cookieless analytics script can go later.

## Placeholders

Every placeholder (copy, images, audio, links, prices, emails) has a `TODO(tag)` comment in the code and is listed in [`TODO.md`](./TODO.md).

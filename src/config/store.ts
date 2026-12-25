// Store configuration: the ONE place that decides what is for sale.
//
// Moonbase (the merchant of record) hosts checkout, downloads and customer
// accounts. The site only links to its pages, so there is no third-party
// script here and nothing that can stop a Buy button from working.
//
// TO GO LIVE (see README, "Opening the store"):
//   1. The Moonbase account must be out of demo mode.
//   2. Upload the installers to each product's Releases in Moonbase.
//   3. Set `onSale: true` for each product that is ready.
//   4. Set `enabled: true`.
// A bundle goes on sale by itself once every product in it is on sale.

export const STORE = {
  /** Master switch. While false, nothing on the site shows a price or a Buy button. */
  enabled: false,

  /** Hosted store: /buy/<id>, /buy/bundle/<id>, /download/<id>. */
  moonbaseAccountUrl: 'https://ljprecords.moonbase.sh',

  currency: 'USD',
  trialDays: 7,
  computersPerLicence: 3,

  /**
   * The introductory price. It is shown only while `endsOn` (YYYY-MM-DD, the
   * last day it is available, Toronto time) is set and not past, always with
   * that date. Set the SAME end date on each discount in Moonbase (Discounts,
   * Validity). Left empty, the site shows the normal prices.
   */
  launchOffer: { endsOn: '' as string },

  products: {
    vacancy: {
      id: 'vacancy', name: 'VACANCY',
      price: 39, launchPrice: 29,
      onSale: false,
      /** 'ready' once the signed Windows installer is uploaded to Moonbase. */
      windows: 'soon' as 'ready' | 'soon',
    },
    lightSeeker: {
      id: 'light-seeker', name: 'LIGHT SEEKER',
      price: 49, launchPrice: 39,
      onSale: false,
      windows: 'soon' as 'ready' | 'soon',
    },
    dungeonCrawler: {
      id: 'dungeon-crawler', name: 'DUNGEON CRAWLER',
      price: 49, launchPrice: 39,
      onSale: false,
      windows: 'soon' as 'ready' | 'soon',
    },
    // In development. Not in Moonbase yet; keep onSale false.
    worldbuilder: { id: 'worldbuilder', name: 'WORLDBUILDER', price: 0, launchPrice: 0, onSale: false, windows: 'soon' as 'ready' | 'soon' },
    worldbuilderLite: { id: 'worldbuilder-lite', name: 'WORLDBUILDER Lite', price: 0, launchPrice: 0, onSale: false, windows: 'soon' as 'ready' | 'soon' },
  },

  bundles: {
    collection: {
      id: 'windward-collection', name: 'Windward Collection',
      line: 'All three: VACANCY, LIGHT SEEKER and DUNGEON CRAWLER, each with its effect.',
      price: 99, launchPrice: 79,
      contains: ['vacancy', 'lightSeeker', 'dungeonCrawler'],
    },
    lightAndDark: {
      id: 'light-and-dark', name: 'Light & Dark Bundle',
      line: 'The twin fantasy worlds: LIGHT SEEKER and DUNGEON CRAWLER, each with its effect.',
      price: 79, launchPrice: 69,
      contains: ['lightSeeker', 'dungeonCrawler'],
    },
  },
} as const;

export type ProductKey = keyof typeof STORE.products;
export type BundleKey = keyof typeof STORE.bundles;

/** Is this product really for sale right now? (Its own flag AND the master switch.) */
export function isOnSale(key: ProductKey): boolean {
  return (STORE.enabled as boolean) && (STORE.products[key].onSale as boolean);
}

/** What a product's status line says. */
export function availability(key: ProductKey) {
  const p = STORE.products[key];
  const onSale = isOnSale(key);
  const winReady = (p.windows as string) === 'ready';
  return {
    onSale,
    label: onSale ? 'Available now' : 'Coming soon',
    platforms: onSale && !winReady ? 'Mac now, Windows soon' : 'Mac and Windows',
  };
}

/** Bundles whose every product is on sale. */
export function bundlesOnSale() {
  return (Object.keys(STORE.bundles) as BundleKey[])
    .map((key) => ({ key, ...STORE.bundles[key] }))
    .filter((b) => b.contains.every((k) => isOnSale(k)));
}

/** The launch offer, if it is dated and not over (checked when the site is built, and again in the browser). */
export function launchOffer(today = new Date()): { endsOn: string; label: string } | null {
  const end = STORE.launchOffer.endsOn as string;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(end)) return null;
  const now = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', year: 'numeric', month: '2-digit', day: '2-digit' }).format(today);
  if (now > end) return null;
  const [y, m, d] = end.split('-').map(Number);
  const label = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(Date.UTC(y, m - 1, d)));
  return { endsOn: end, label };
}

const base = STORE.moonbaseAccountUrl;
export const buyUrl = (key: ProductKey) => `${base}/buy/${STORE.products[key].id}`;
export const bundleUrl = (key: BundleKey) => `${base}/buy/bundle/${STORE.bundles[key].id}`;
/** Installers. The 7-day trial starts inside the plug-in, from the same installer. */
export const downloadUrl = (key: ProductKey) => `${base}/download/${STORE.products[key].id}`;

// en-US prints a plain "$29"; the site says US dollars next to it.
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export function formatPrice(amount: number): string {
  if (amount === 0) return 'Free';
  return `US${usd.format(amount)}`;
}

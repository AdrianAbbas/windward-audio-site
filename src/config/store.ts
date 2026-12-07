// Store configuration: the ONE place to connect Moonbase, and the ONE place
// each product's availability is set.
//
// Payments, licence keys and downloads will run through Moonbase's embedded
// storefront. Nothing here talks to Moonbase yet. To go live:
//   1. Fill in `moonbaseAccountUrl` and the product IDs below.
//   2. Uncomment the Moonbase <script> in src/layouts/BaseLayout.astro.
//   3. Set `enabled: true`.
// The buttons in src/components/store/ read from this file, and
// src/scripts/store.ts calls Moonbase when they are clicked.
//
// RELEASING A PRODUCT: set its `onSale` to true. That one line turns its
// status into "Available now" everywhere (home, /products, its own page, its
// cards) and puts a Buy button on its page. Check its `price` first.

export const STORE = {
  // Leave false until Moonbase is set up. While false, store buttons show a
  // polite "store opens soon" message instead of calling Moonbase.
  enabled: false,

  // TODO(moonbase): your Moonbase storefront URL, e.g. https://windward.moonbase.sh
  moonbaseAccountUrl: 'https://TODO-account.moonbase.sh',

  currency: 'USD',

  products: {
    vacancy: {
      // TODO(moonbase): real Moonbase product ID for VACANCY (one download installs VACANCY and VACANCY FX).
      id: 'TODO-vacancy-product-id',
      name: 'VACANCY',
      // TODO(price): placeholder, not shown anywhere until onSale is true.
      price: 49,
      onSale: false,
      platforms: 'Mac and Windows',
    },
    lightSeeker: {
      // TODO(moonbase): real Moonbase product ID for LIGHT SEEKER (instrument and FX in one download).
      id: 'TODO-light-seeker-product-id',
      name: 'LIGHT SEEKER',
      // TODO(price): placeholder, not shown anywhere until onSale is true.
      price: 49,
      onSale: false,
      platforms: 'Mac and Windows',
    },
    dungeonCrawler: {
      // TODO(moonbase): real Moonbase product ID for DUNGEON CRAWLER (instrument and FX in one download).
      id: 'TODO-dungeon-crawler-product-id',
      name: 'DUNGEON CRAWLER',
      // TODO(price): placeholder, not shown anywhere until onSale is true.
      price: 49,
      onSale: false,
      platforms: 'Mac and Windows',
    },
    worldbuilder: {
      // TODO(moonbase): real Moonbase product ID for WORLDBUILDER.
      id: 'TODO-worldbuilder-product-id',
      name: 'WORLDBUILDER',
      // TODO(price): not shown while WORLDBUILDER is in development.
      price: 89,
      introPrice: 59,
      onSale: false,
      platforms: 'Mac',
    },
    worldbuilderLite: {
      // TODO(moonbase): real Moonbase product ID for WORLDBUILDER Lite (free).
      id: 'TODO-worldbuilder-lite-product-id',
      name: 'WORLDBUILDER Lite',
      price: 0,
      onSale: false,
      platforms: 'Mac',
    },
  },
} as const;

export type ProductKey = keyof typeof STORE.products;

/** What a product's status line says, from its `onSale` flag. */
export function availability(key: ProductKey) {
  const p = STORE.products[key];
  return {
    onSale: p.onSale as boolean,
    label: p.onSale ? 'Available now' : 'Coming soon',
    platforms: p.platforms as string,
  };
}

// Intl keeps the format right; en-CA prints "US$89".
const usd = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export function formatPrice(amount: number): string {
  if (amount === 0) return 'Free';
  return usd.format(amount);
}

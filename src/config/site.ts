// Site-wide settings. Every TODO here is listed in TODO.md.

export const SITE = {
  name: 'Windward Audio',
  legalName: 'LJP RECORDS INC.',
  tagline: "Instruments for places that don't exist.",
  url: 'https://windwardaudio.ca',
  supportEmail: 'support@windwardaudio.ca',
  location: 'Ontario, Canada',
  // TODO(legal): the business mailing address. Ontario's Consumer Protection Act
  // asks online sellers to show it before a sale, so fill it in before the store
  // opens. It appears on the Terms and Support pages once set.
  mailingAddress: '',
  // TODO(social): Adrian's accounts are @windwardaudio. Replace each '#TODO' with the
  // full https:// address once he has confirmed that platform; links show only then.
  social: [
    { label: 'YouTube', href: '#TODO-youtube' },
    { label: 'Instagram', href: '#TODO-instagram' },
    { label: 'TikTok', href: '#TODO-tiktok' },
  ],
} as const;

// house/fantasy/scifi/threshold are the site's realms; vacancy/dungeon/radiant are
// product identities (VACANCY, DUNGEON CRAWLER, LIGHT SEEKER) used on their own pages.
export type Realm = 'house' | 'fantasy' | 'scifi' | 'threshold' | 'vacancy' | 'dungeon' | 'radiant';

/** A background's tone: picks the logo's -for-light or -for-dark files. */
export type Tone = 'light' | 'dark';

// "Plug-ins" stays highlighted on every product page (`also`).
export const NAV = [
  { label: 'Plug-ins', href: '/products', also: ['/vacancy', '/light-seeker', '/dungeon-crawler', '/worldbuilder'] },
  { label: 'About', href: '/about', also: [] },
  { label: 'Support', href: '/support', also: [] },
] as const;

export const LEGAL_NAV = [
  { label: 'Terms', href: '/legal/terms' },
  { label: 'Privacy', href: '/legal/privacy' },
  { label: 'Cookies', href: '/legal/cookies' },
  { label: 'Refunds', href: '/legal/refunds' },
  { label: 'EULA', href: '/legal/eula' },
  { label: 'Licences', href: '/legal/licences' },
] as const;

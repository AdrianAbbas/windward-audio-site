// The Windward Audio line-up. Facts follow each plug-in's own repository
// (README, CHANGELOG, docs and build settings, read on 2026-12-07).
// Availability (Coming soon / Available now) is NOT set here: it lives in
// src/config/store.ts (`onSale`), one line per product.
import type { ImageMetadata } from 'astro';
import type { Realm } from '../config/site';
import { STORE, availability, formatPrice, launchOffer, type ProductKey } from '../config/store';

import worldShot from '../assets/screens/worldbuilder-world-1x.webp';
import vacancyHospital from '../assets/products/vacancy-hospital.webp';
import vacancyPool from '../assets/products/vacancy-pool.webp';
import vacancyMall from '../assets/products/vacancy-mall.webp';
import vacancyHotel from '../assets/products/vacancy-hotel.webp';
import vacancySubway from '../assets/products/vacancy-subway.webp';
import vacancyOffice from '../assets/products/vacancy-office.webp';
import vacancySchool from '../assets/products/vacancy-school.webp';
import vacancyUi from '../assets/products/vacancy-ui.webp';
import vacancyFxUi from '../assets/products/vacancy-fx-ui.webp';
import lightMap from '../assets/products/light-map.webp';
import lightGates from '../assets/products/light-gates-of-dawn.webp';
import lightNave from '../assets/products/light-nave.webp';
import lightGlade from '../assets/products/light-butterfly-glade.webp';
import lightUi from '../assets/products/light-ui.webp';
import lightFxUi from '../assets/products/light-fx-ui.webp';
import dungeonMap from '../assets/products/dungeon-map.webp';
import dungeonBoss from '../assets/products/dungeon-boss-lair.webp';
import dungeonHall from '../assets/products/dungeon-great-hall.webp';
import dungeonTreasure from '../assets/products/dungeon-treasure-room.webp';
import dungeonUi from '../assets/products/dungeon-ui.webp';
import dungeonFxUi from '../assets/products/dungeon-fx-ui.webp';
import dungeonWarmth from '../assets/products/dungeon-warmth-controls.webp';

export interface Shot { image: ImageMetadata; alt: string; caption: string }
export interface WorldGroup { name: string; note?: string; items: { name: string; detail?: string }[]; footer?: string }

export interface Product {
  slug: string;
  name: string;
  /** Its entry in src/config/store.ts, which decides "Coming soon" or "Available now". */
  storeKey: ProductKey;
  /** Shown instead of the store status (WORLDBUILDER: "In development"). */
  stage?: string;
  realm: Realm;
  /** What it is, in a few words. */
  kind: string;
  formats: string;
  /** The one-line hook. */
  tagline: string;
  summary: string;
  /** pixel: the image is pixel art at native size; shown as is and scaled up crisply. */
  card: { image: ImageMetadata; alt: string; pixel?: boolean };
}

export interface ProductDetail extends Product {
  lede: string;
  facts: [string, string][];
  editions: { name: string; body: string }[];
  intro: { title: string; paras: string[] };
  /** hero: the page's first picture (also the card's); scenes: places; interfaces: the plug-ins' own windows. */
  gallery: { hero: Shot; scenes: Shot[]; interfaces: Shot[] };
  /** listen: shown when every place has a sample of its instrument (src/data/samples.json); each place is then a play button. */
  worlds: { title: string; lede: string; listen?: string; groups: WorldGroup[] };
  /** chips: instruments, each a play button for its sample. */
  extra?: { title: string; lede: string; listen: string; chips: string[] };
  spotlight?: { title: string; lede: string; image: Shot; points: { name: string; body: string }[]; footer?: string };
  features: { title: string; body: string }[];
  requirements: [string, string][];
  faq: [string, string][];
}

/** The status line for any product: "Coming soon", "Available now" or its stage. */
export function statusOf(p: Product) {
  const a = availability(p.storeKey);
  return { label: p.stage ?? a.label, platforms: a.platforms, onSale: !p.stage && a.onSale };
}

// Every repo builds universal binaries (arm64 + x86_64) with a macOS 10.15 deployment target.
const winReady = (key: ProductKey) => (STORE.products[key].windows as string) === 'ready';
const requirementsFor = (name: string, key: ProductKey): [string, string][] => [
  ['Mac', 'macOS 10.15 Catalina or later, on Apple Silicon or Intel'],
  ['Formats', 'Audio Unit (AU) and VST3. Signed and notarized by Apple'],
  ['Windows', winReady(key) ? 'Windows 10 or 11 (64-bit), VST3' : 'Windows 10 or 11 (64-bit), VST3: coming soon'],
  ['Hosts', 'Tested in Logic Pro and GarageBand; other AU and VST3 hosts too'],
  ['Download', `One installer for both plug-ins: ${name} and ${name} FX`],
];

const faqWhen = (name: string, key: ProductKey): [string, string] => availability(key).onSale ? [
  `What does ${name} cost, and can I try it first?`,
  `${launchOffer() ? `${formatPrice(STORE.products[key].launchPrice)} until ${launchOffer()!.label}, then ${formatPrice(STORE.products[key].price)}` : formatPrice(STORE.products[key].price)}, paid once, for the instrument and the effect on up to three of your computers. To try it, download the same installer, open the plug-in and choose Start 7-day trial. The trial is the full plug-in and needs a free account, not a card. When it ends your songs still open with every setting kept; the instrument goes silent and the effect passes your sound through unchanged until you activate it.`,
] : [
  `When does ${name} come out, and what will it cost?`,
  `Soon. It is finished on the Mac, and the Windows version is in progress. The price isn’t set yet. Join the launch list on this page and we’ll send you one email when it’s out.`,
];
const faqComputer = (key: ProductKey): [string, string] => [
  'Will it run on my computer?',
  `On a Mac: macOS 10.15 Catalina or later, Apple Silicon or Intel, as an Audio Unit or VST3 plug-in in Logic Pro, GarageBand and other hosts. On Windows: a VST3 for Windows 10 and 11 (64-bit)${winReady(key) ? '' : ' is on its way'}. It does not come as AAX, so it will not load in Pro Tools.`,
];

// ── VACANCY ───────────────────────────────────────────────────────────
// [place, its three Characters, what you hear there]
const vacancyPlaces: [string, string, string][] = [
  ['Vacant Hospital', 'Sterile Silence · After Hours · Something Wrong', 'A long, cold corridor: mains hum, a ballast buzz and a flutter echo between parallel walls.'],
  ['Empty Shopping Mall', 'Closing Time · Forgotten · Endless', 'A vast atrium with an escalator still running. Your music comes back over the PA from another wing.'],
  ['Abandoned School', 'After Class · Childhood Memory · Nightmare', 'Lockers that ring, a wall clock ticking once a second, a melody that wobbles like an old tape.'],
  ['Underground Parking Garage', 'Vacant · Distant Movement · Pursuit', 'Concrete, ventilation fans, a slap-back off the pillars and a deep boom.'],
  ['Abandoned Indoor Pool', 'Still Water · Forgotten Summer · Submerged', 'Almost silent. Still water, bright tiles, a long shimmering tail and a layer heard from under the surface.'],
  ['Empty Hotel', 'Late Night · Faded Luxury · Room 404', 'Carpet, an ice machine down the hall, and your music through the wall from the next room.'],
  ['Deserted Subway Station', 'Last Train · Abandoned · Approaching', 'A tiled platform, the rails still humming, echoes running away down the tunnel.'],
  ['Empty Supermarket', 'Closing Shift · Nostalgia · Fluorescent Nightmare', 'Refrigerators cycling on and off, music from a grid of ceiling speakers.'],
  ['Endless Office', 'After Hours · Dream State · Infinite Cubicles', 'The fluorescent hum is the room, and it gets into everything you play.'],
  ['Impossible Room', 'Familiar · Unstable · Beyond Reality', 'A small room with a cathedral’s tail, echoes at the wrong pitch, and sudden total silence.'],
];

const vacancy: ProductDetail = {
  slug: 'vacancy',
  name: 'VACANCY',
  storeKey: 'vacancy',
  realm: 'vacancy',
  kind: 'Instrument + effect',
  formats: 'AU / VST3',
  tagline: 'Unsettling instruments inside empty places.',
  summary: 'Twenty fragile instruments played inside ten empty buildings, and an effect that puts any track there: a hospital corridor at night, a mall after closing, a pool where the water never moves.',
  card: { image: vacancyHospital, alt: 'An empty hospital corridor under fluorescent light, from VACANCY.' },
  lede: 'Choose a place, play a worn piano melody, and hear it become part of the building. VACANCY is the instrument; VACANCY FX sends your own tracks into the same ten places.',
  facts: [['Places', '10'], ['Instruments', '20'], ['Characters', '30'], ['Presets', '142']],
  editions: [
    { name: 'VACANCY', body: 'The instrument. Six slots, each able to play any of the twenty instruments, from a forgotten piano to bowed glass, with its own effects inside the place’s room. Play it from your keyboard or the piano roll. 116 presets.' },
    { name: 'VACANCY FX', body: 'The effect. Put it on vocals, guitar, synths, drums or a whole mix, and it sounds as if it were played in one of the ten places, worn like an old tape if you want it. Level-matched in every room, with 26 presets sorted by source and an A/B compare.' },
  ],
  intro: {
    title: 'The room is the sound.',
    paras: [
      'VACANCY’s places are still: a steady hum, quiet room tone, a rare sound far away. What makes each one is its acoustics: the flutter between hospital walls, the concrete of a parking garage, the bright tiles of an indoor pool.',
      'Each place also has one effect no other place uses. In the mall your music drifts over the PA from another wing; in the hotel you hear it through the wall from the next room; in the impossible room the echoes come back at the wrong pitch.',
    ],
  },
  gallery: {
    hero: { image: vacancyHospital, alt: 'A long hospital corridor, pale green walls, ceiling lights fading into the distance.', caption: 'Vacant Hospital' },
    scenes: [
      { image: vacancyPool, alt: 'An indoor pool under skylights, still turquoise water, white tiles.', caption: 'Abandoned Indoor Pool' },
      { image: vacancyMall, alt: 'An empty shopping mall atrium with an escalator and a polished floor.', caption: 'Empty Shopping Mall' },
      { image: vacancyHotel, alt: 'A long hotel corridor with patterned red carpet and wall lamps.', caption: 'Empty Hotel' },
      { image: vacancySubway, alt: 'An empty tiled subway platform with teal pillars and a yellow safety line.', caption: 'Deserted Subway Station' },
      { image: vacancyOffice, alt: 'An endless yellow office with ceiling tiles and fluorescent panels, no furniture.', caption: 'Endless Office' },
      { image: vacancySchool, alt: 'A school corridor lined with teal lockers under fluorescent lights.', caption: 'Abandoned School' },
    ],
    interfaces: [
      { image: vacancyUi, alt: 'The VACANCY window: the hospital corridor fills it like a camcorder viewfinder, with a film strip of the ten places and the instrument controls along the bottom.', caption: 'VACANCY: the place is the interface' },
      { image: vacancyFxUi, alt: 'The VACANCY FX window: the same viewfinder with Mix, Intensity, Input, Output, Space and Room Sound along the bottom.', caption: 'VACANCY FX: any track, in any of the ten places' },
    ],
  },
  worlds: {
    title: 'Ten empty buildings.',
    lede: 'Each place reshapes every instrument, has its own room and its own rare sounds, and three Characters that change its light and mood.',
    groups: vacancyPlaces.map(([name, chars, detail]) => ({ name, items: [{ name: chars }], note: detail })),
  },
  extra: {
    title: 'Twenty instruments',
    lede: 'Most of them play the developer’s own recordings, matched in level in every room.',
    listen: 'Press one to hear it. All twenty play the same tune, from our song “the pool is closing soon”.',
    chips: ['Forgotten Piano', 'Faded Synth', 'Glass Memories', 'Empty Choir', 'Lost Music Box', 'Hollow Drone', 'Old Guitar', 'Faded Strings', 'Hallway Pizzicato', 'Toy Piano', 'Lounge E-Piano', 'Elevator Vibraphone', 'Mall Chimes', 'Solo Voice', 'Distant Radio', 'Cassette Strings', 'Arcade Lead', 'Basement Bass', 'Warped Organ', 'Bowed Glass'],
  },
  features: [
    { title: 'Places with real acoustics', body: 'Each room has its own decay, reflections, damping and width, so the same melody sounds cold in the hospital, cavernous in the mall and close in the hotel.' },
    { title: 'Thirty Characters', body: 'Three per place, from Sterile Silence to Something Wrong. Each changes which sounds happen, the mood of the room and the colour of the picture.' },
    { title: 'Worn, like a memory', body: 'One big knob makes everything unsteady: detune, drift, wow and flutter, faint ghosts, worn-out highs, sour notes, sounds that fade away and come back. Ten controls set each one.' },
    { title: 'Four macros', body: 'Presence, Scale, Activity and Unreal: bring the instruments forward, stretch the room, invite rare events, or let the place come apart in its own way.' },
    { title: 'Far Away', body: 'Hear the instruments from somewhere else in the building: over the PA in another wing, or through the wall from the next room.' },
    { title: 'Scenes A and B, and evolution', body: 'Morph between two settings, or let the place drift slowly on its own. The same seed always drifts the same way.' },
    { title: 'The viewfinder', body: 'Every place is a photographic scene that fills the window. Its lights flicker with the hum and swell with the notes; the controls sit on thin strips, like an old camcorder.' },
    { title: 'Light on your computer', body: 'Eco, Standard and High quality. You can also export a place’s ambience as a WAV file to use anywhere.' },
  ],
  requirements: requirementsFor('VACANCY', 'vacancy'),
  faq: [
    ['What is the difference between VACANCY and VACANCY FX?', 'VACANCY is an instrument: you play its twenty instruments from a keyboard or the piano roll. VACANCY FX is an effect: it puts any recorded or virtual track into the same ten places. One installer puts both on your computer.'],
    ['What does a place sound like when nothing is playing?', 'Almost nothing, on purpose: a hum, quiet room tone, and every minute or so a sound far away. Turn Activity down to 0 % for only the hum, or up for more.'],
    faqComputer('vacancy'),
    ['Can I move a song between a Mac and a PC?', 'Yes, once the Windows version is out. Songs and presets open on either with the same settings and sound.'],
    faqWhen('VACANCY', 'vacancy'),
  ],
};

// ── LIGHT SEEKER ──────────────────────────────────────────────────────
const lightLocations: [string, string, [string, string][]][] = [
  ['Celestial Citadel', 'radiant brass and strings', [['Gates of Dawn', 'Fanfare Trumpets'], ['Hall of Mirrors', 'Shimmering Strings'], ['Throne of Light', 'Orchestral Chord Pad'], ['Spire Summit', 'Soaring Horn']]],
  ['Sky Temple', 'bells and voices', [['Cloud Steps', 'Rising Harp Glissando'], ['Sanctum', 'Angelic Choir'], ['Bell Garden', 'Wind Chimes and Bells']]],
  ['Elven Sanctuary', 'harps and flutes', [['Moonwell', 'Glass Harp'], ['Leaf Halls', 'Elven Lyre'], ['Starlit Canopy', 'Airy Flute']]],
  ['Crystal Palace', 'crystal', [['Prism Hall', 'Crystal Bells'], ['Mirror Lake', 'Glass Harmonica Pad'], ['Diamond Vault', 'Celesta']]],
  ['Blossom Meadow', 'pastoral', [['Sunlit Meadow', 'Warm Acoustic Guitar'], ['Butterfly Glade', 'Bouncy Kalimba'], ['Wildflower Hill', 'Pastoral Oboe']]],
  ['Golden Cathedral', 'sacred and golden', [['Nave of Light', 'Grand Organ'], ['Choir Loft', 'Radiant Choir'], ['Stained Glass Chapel', 'Celesta and Harp']]],
  ['Floating Isles', 'airy', [['Cloud Bridge', 'Cloud Pad'], ['Windswept Isle', 'Breathy Wind Flute'], ['Sky Harbour', 'Shimmering Pluck']]],
  ['Royal Gardens', 'courtly', [['Rose Garden', 'Concert Harp'], ['Fountain Court', 'Music Box'], ['Marble Colonnade', 'Harpsichord']]],
  ['Fairy Glade', 'twinkly', [['Mushroom Ring', 'Bouncy Pizzicato'], ['Firefly Hollow', 'Twinkling Glockenspiel'], ['Fairy Court', 'Fairy Harp']]],
  ['Dragon’s Peak', 'epic and heroic', [['Eyrie', 'Heroic Horns'], ['Golden Nest', 'Warm Strings'], ['Summit of Winds', 'Epic Choir and Brass']]],
];
const lightCount = lightLocations.reduce((n, [, , p]) => n + p.length, 0);

const light: ProductDetail = {
  slug: 'light-seeker',
  name: 'LIGHT SEEKER',
  storeKey: 'lightSeeker',
  realm: 'radiant',
  kind: 'Instrument + effect',
  formats: 'AU / VST3',
  tagline: 'A sunlit realm of sky castles and crystal palaces.',
  summary: `${lightCount} places across a painted, sunlit map, each with its own instrument and its own shimmering space. Uplifting and majestic, as an instrument and as an effect.`,
  card: { image: lightMap, alt: 'The painted LIGHT SEEKER map: green meadows, a river, crystal spires and a mountain range in daylight.' },
  lede: 'Click a location on the sunlit map to zoom in, then choose a place: fanfare trumpets at the Gates of Dawn, a glass harp at the Moonwell, a grand organ in the Nave of Light.',
  facts: [['Locations', '10'], ['Places', String(lightCount)], ['Instruments', String(lightCount)], ['Presets', '77']],
  editions: [
    { name: 'LIGHT SEEKER', body: 'The instrument. Every place has its own instrument, played from your keyboard or the piano roll inside that place’s space. Travel and the space changes while held notes ring on; Lock instrument carries one instrument through every place. 50 presets.' },
    { name: 'LIGHT SEEKER FX', body: 'The effect. Every place transforms any track (guitar, synth, piano, voice) with its own space and a signature no other place uses, level-matched so nothing jumps out. 27 presets.' },
  ],
  intro: {
    title: 'Uplifting, shimmering, majestic.',
    paras: [
      'LIGHT SEEKER is the bright twin of DUNGEON CRAWLER. Its places are sky castles and crystal palaces, blossom meadows and golden cathedrals, each with an instrument of its own.',
      'The brass and woodwinds are real recordings, shaped into LIGHT SEEKER’s own sound, and the guitar, kalimba, violin and soft pad are the developer’s own. Each space has a signature: a rising shimmer on the Cloud Steps, colours split across the stereo field in the Prism Hall, echoes soaring a fifth higher from the Sky Harbour.',
    ],
  },
  gallery: {
    hero: { image: lightMap, alt: 'The painted sunlit map with meadows, a river, crystal spires and snowy mountains.', caption: 'The map' },
    scenes: [
      { image: lightGates, alt: 'A white castle with many spires on a rocky island above the clouds.', caption: 'Celestial Citadel · Gates of Dawn' },
      { image: lightNave, alt: 'A golden cathedral nave with stained glass and blue pillars.', caption: 'Golden Cathedral · Nave of Light' },
      { image: lightGlade, alt: 'A meadow glade of blossoming pink trees under a bright sky.', caption: 'Blossom Meadow · Butterfly Glade' },
    ],
    interfaces: [
      { image: lightUi, alt: 'The LIGHT SEEKER instrument window: the sunlit map above the instrument panel and an on-screen keyboard.', caption: 'LIGHT SEEKER: the instrument' },
      { image: lightFxUi, alt: 'The LIGHT SEEKER FX window: the sunlit map with the effect’s controls along the bottom.', caption: 'LIGHT SEEKER FX: the effect' },
    ],
  },
  worlds: {
    title: `Ten locations, ${lightCount} places.`,
    lede: 'Each location is a family; each place has an instrument of its own, good on its own and in its space.',
    listen: `Press a place to hear its instrument. All ${lightCount} play the same tune.`,
    groups: lightLocations.map(([name, family, places]) => ({
      name, note: family, items: places.map(([p, inst]) => ({ name: p, detail: inst })),
    })),
  },
  features: [
    { title: 'An instrument for every place', body: 'From Fanfare Trumpets to a Bouncy Kalimba, each with Tone, Attack, Release and a Character control of its own: the trumpets’ piccolo, the choir’s descant, the harp’s glissando.' },
    { title: 'Choirs that grow', body: 'Vowel morphs through the sung vowels; Ensemble brings singers in one by one, up to eight, each its own take and place in the stereo field.' },
    { title: 'Balanced from the start', body: 'Every instrument arrives at the right level for its kind of part, so a mix starts balanced before you touch a fader.' },
    { title: 'Punch', body: 'Each note starts a little louder and settles back, set per instrument, with a limiter so it never clips.' },
    { title: 'Journeys', body: 'Let the sound travel through the places in time with your song, roam a location on its own, or automate it from your DAW.' },
    { title: 'A MIX section', body: 'Reverb, echoes, modulation, character and atmosphere on their own sliders, with low cut, pre-delay and a duck that lets the tails bloom in the gaps.' },
    { title: 'A painted, sunlit world', body: 'A painterly map you zoom into, location by location, with a scene for every place. Search finds any instrument, place or preset.' },
    { title: 'Made for real sessions', body: 'Your own presets, A/B compare, undo and redo, window sizes, and an Eco quality setting for laptops.' },
  ],
  requirements: requirementsFor('LIGHT SEEKER', 'lightSeeker'),
  faq: [
    ['What is the difference between LIGHT SEEKER and LIGHT SEEKER FX?', 'LIGHT SEEKER is an instrument: each place plays its own instrument from your keyboard or the piano roll. LIGHT SEEKER FX is an effect: it puts any track into the same places. One installer puts both on your computer.'],
    ['Can I play one instrument in a different place?', 'Yes. Turn on Lock instrument and travel: the instrument stays and only the space changes. Or pick any place’s instrument from the Instruments menu.'],
    ['How is it different from DUNGEON CRAWLER?', 'They are twins: the same kind of map and travel, the opposite mood. DUNGEON CRAWLER descends into a dark realm; LIGHT SEEKER rises into a sunlit one, with its own places, instruments and spaces.'],
    faqComputer('lightSeeker'),
    faqWhen('LIGHT SEEKER', 'lightSeeker'),
  ],
};

// ── DUNGEON CRAWLER ───────────────────────────────────────────────────
const dungeonLocations: [string, string, string[], string][] = [
  ['Dungeon', 'dark orchestral', ['Corridors', 'Entrance Hall', 'Prison Cells', 'Treasure Room', 'Final Boss Lair'], 'Contrabass Pizzicato · Cello Drone-Lead · Iron Chains · Golden Celesta · Doom Brass & Choir'],
  ['Castle', 'royal court', ['Courtyard', 'Great Hall', 'Throne Room', 'Chapel', 'Tower Top'], 'Lute · Brass Fanfare · Royal Strings · Chamber Organ · Heroic Horn'],
  ['Cathedral', 'sacred voices and bells', ['Cloister', 'Nave', 'Crypt', 'Bell Tower'], 'Soft Choir · Pipe Organ · Monk Chant · Church Bells'],
  ['Haunted Forest', 'eerie wood and wind', ['Forest Edge', 'Old Path', 'Witch’s Hut', 'Ancient Grove'], 'Wooden Flute · Cello Harmonics · Music Box · Ancient Harp'],
  ['Caverns', 'stone, crystal and water', ['Cave Mouth', 'Crystal Cavern', 'Underground Lake', 'Dragon’s Hoard'], 'Stone Marimba · Crystal Bells · Water Kalimba · Hoard Gong'],
  ['Village', 'weary folk', ['Village Green', 'Tavern', 'Market Square', 'Blacksmith'], 'Tin Whistle · Weary Guitar · Fiddle · Tuned Anvil'],
  ['Swamp', 'murky', ['Mire', 'Bog', 'Sunken Ruins'], 'Detuned Banjo · Murky Reed · Drowned Bells'],
  ['Mountains', 'highland stone', ['Foothills', 'Mountain Pass', 'Frozen Peak', 'Dwarven Hall'], 'Shepherd’s Flute · War Drums · Ice Glockenspiel · Dwarven Chant'],
  ['Necropolis', 'death and ghosts', ['Gates', 'Graveyard', 'Mausoleum'], 'Dark Choir Pad · Ghost Violin · Tolling Bell & Organ'],
  ['Wizard’s Tower', 'arcane', ['Stairwell', 'Library', 'Alchemy Lab', 'Observatory'], 'Harpsichord Arpeggio · Clavichord · Glass Marimba · Celestial Pad'],
];

const dungeon: ProductDetail = {
  slug: 'dungeon-crawler',
  name: 'DUNGEON CRAWLER',
  storeKey: 'dungeonCrawler',
  realm: 'dungeon',
  kind: 'Instrument + effect',
  formats: 'AU / VST3',
  tagline: 'A dark realm under a red moon.',
  summary: '40 places across a painted dark-fantasy map, from the Dungeon’s corridors to the Final Boss Lair. An instrument for every place, a warm worn-tape sound, and an effect that puts any track there.',
  card: { image: dungeonMap, alt: 'The painted DUNGEON CRAWLER map: a dark realm lit red, with the Dungeon, Castle, Cathedral and other locations joined by a red path.' },
  lede: 'A painted map of a dark realm is the interface. Choose a place and you choose its instrument and its space together: a contrabass pizzicato in the Dungeon’s corridors, church bells in the bell tower, a ghost violin in the graveyard.',
  facts: [['Locations', '10'], ['Places', '40'], ['Instruments', '40'], ['Plug-ins', '2']],
  editions: [
    { name: 'DUNGEON CRAWLER', body: 'The instrument. Play it from your keyboard or the piano roll: every place has its own instrument, inside its own space, with the warm, worn tape sound on by default. Lock the instrument to carry it into another place, like the Tavern’s guitar in the Final Boss Lair.' },
    { name: 'DUNGEON CRAWLER FX', body: 'The effect. Put it on any track (guitar, synth, piano, voice) and it sounds as if it were played there, with the place’s room and a signature effect no other place uses. Warmth, Grit and Air are there when you want them.' },
  ],
  intro: {
    title: 'Every place sounds different.',
    paras: [
      'Each of the forty places has its own room and a signature no other place uses: iron bars ringing in the Prison Cells, a glittering octave sparkle in the Treasure Room, a sub-octave choir in the Final Boss Lair, canyon echoes in the Mountain Pass.',
      'Travel between them instantly, over seconds or in time with the song, with no clicks and the tails ringing on. Or set a journey and let it wander the realm on its own.',
    ],
  },
  gallery: {
    hero: { image: dungeonMap, alt: 'The painted map of the dark realm under a red glow.', caption: 'The map' },
    scenes: [
      { image: dungeonBoss, alt: 'A dark tower lit red from below in a black void: the Final Boss Lair.', caption: 'Dungeon · Final Boss Lair' },
      { image: dungeonHall, alt: 'A vaulted castle hall lit by a red window and torches.', caption: 'Castle · Great Hall' },
      { image: dungeonTreasure, alt: 'The Treasure Room, a dark cave glinting red over piles of treasure.', caption: 'Dungeon · Treasure Room' },
    ],
    interfaces: [
      { image: dungeonUi, alt: 'The DUNGEON CRAWLER instrument window: the Castle’s Throne Room above the instrument panel, an on-screen keyboard and the Grit, Warmth, Air and Mono controls.', caption: 'DUNGEON CRAWLER: the instrument' },
      { image: dungeonFxUi, alt: 'The DUNGEON CRAWLER FX window: the Necropolis gates under a red moon, with the effect’s controls along the bottom.', caption: 'DUNGEON CRAWLER FX: the effect' },
    ],
  },
  spotlight: {
    title: 'Warmth, Grit, Air and Mono.',
    lede: 'The warm, hazy, weary sound of old dungeon-synth tapes, on every instrument and on anything you run through the effect. The place’s own space comes first, so every place still sounds like itself.',
    image: { image: dungeonWarmth, alt: 'The Grit, Warmth and Air rollers and the Mono switch, with Grit set to Classic.', caption: 'GRIT, WARMTH, AIR and MONO' },
    points: [
      { name: 'Warmth', body: 'A gentle ensemble and detune, tape wow and flutter, soft tape saturation, a slow compressor and a long, dark hall. On by default in the instrument, off in the effect.' },
      { name: 'Grit', body: 'Crushes the sound warmly, like a worn cassette: thicker and darker, never fizzy. Choose its era: Classic, a worn cassette, or Modern, lush and wide.' },
      { name: 'Air', body: 'A faint tape hiss that follows the notes you play and stops when they stop. Barely there by default; turn it up for an obvious one, or off.' },
      { name: 'Mono', body: 'Folds the sound to mono on purpose, for that old-tape feel. Off by default; the sound stays stereo otherwise.' },
    ],
    footer: 'Dungeon synth presets show it off: Cassette Castle Theme, Crypt Organ Drone, Lo-fi Fantasy Flute, Frozen Tower on Cassette and more, and in the effect, Cassette Dungeon, Lo-fi Crypt and Modern Dark Hall.',
  },
  worlds: {
    title: 'Ten locations, forty places.',
    lede: 'Each location is a family of instruments; each place inside it has its own.',
    listen: 'Press a place to hear its instrument. All forty play the same tune, from one of our dark fantasy songs.',
    groups: dungeonLocations.map(([name, family, places, instruments]) => ({
      name, note: family, items: places.map((p, i) => ({ name: p, detail: instruments.split(' · ')[i] })),
    })),
  },
  features: [
    { title: 'An instrument for every place', body: 'Forty instruments, each with five controls of its own, the sustain pedal, pitch bend and mod wheel. Many play the developer’s own recordings: guitar, violin, kalimba, banjo, djembes, piano and voice.' },
    { title: 'Signature effects', body: 'Every place has one effect no other place uses, from ringing iron bars to a reverse swell in the Graveyard.' },
    { title: 'Smooth travel and journeys', body: 'Move between places instantly, over seconds or in tempo, level-matched and click-free. Journeys follow a route over bars; roaming wanders a location by itself.' },
    { title: 'Effects and MIX', body: 'One roller sets how much of the place you hear, from nearly dry to stronger than designed. The MIX panel trims reverb, echoes, modulation and atmosphere when several tracks share a song.' },
    { title: 'Punch', body: 'Every note hits louder and settles back, strongest on the brass, so parts cut through a busy mix.' },
    { title: 'Atmosphere', body: 'Optional, and off by default: sparse, quiet sounds of the place. Torches, drips, wind, crows, a distant bell, a far-off growl.' },
    { title: 'A painted world', body: 'The map and all forty places are painterly scenes. The view zooms in, mist drifts, embers rise, windows flicker and the moon’s glow breathes.' },
    { title: 'Presets for both', body: 'Every instrument in its own place, instruments somewhere unexpected (church bells in the Crystal Cavern), journeys, and dungeon synth sounds.' },
  ],
  requirements: requirementsFor('DUNGEON CRAWLER', 'dungeonCrawler'),
  faq: [
    ['What is the difference between DUNGEON CRAWLER and DUNGEON CRAWLER FX?', 'DUNGEON CRAWLER is an instrument: each place plays its own instrument from your keyboard or the piano roll. DUNGEON CRAWLER FX is an effect: it puts any track into the same places. One installer puts both on your computer.'],
    ['Can I turn the tape sound off?', 'Yes. Warmth is on by default in the instrument and off in the effect. Set it to 0 % for the clean sound, or leave Warmth on and set Air to 0 % to keep the warmth without any hiss.'],
    ['Will it fill my mix with reverb?', 'It doesn’t have to. Turn the Effects roller down for less of the place, or use the MIX panel to trim the reverb and echoes on their own. Brass, strings and drums already send less to the reverb by default.'],
    faqComputer('dungeonCrawler'),
    faqWhen('DUNGEON CRAWLER', 'dungeonCrawler'),
  ],
};

// ── The line-up ───────────────────────────────────────────────────────
export const WORLDBUILDER_CARD: Product = {
  slug: 'worldbuilder',
  name: 'WORLDBUILDER',
  storeKey: 'worldbuilder',
  stage: 'In development',
  realm: 'scifi',
  kind: 'Scoring instrument',
  formats: 'AU / VST3',
  tagline: 'A place to score, in your key and tempo.',
  summary: '26 Places, from castles and taverns to spaceports and nebulae, each an ensemble of six instruments that plays in your song’s key and tempo.',
  card: { image: worldShot, alt: 'The WORLDBUILDER window: world controls, the Living Globe and the active Places.', pixel: true },
};

/** The three finished plug-ins, in the order the site shows them. */
export const LINEUP: ProductDetail[] = [vacancy, light, dungeon];
export const PRODUCTS: Product[] = [...LINEUP, WORLDBUILDER_CARD];
export const productBySlug = (slug: string) => LINEUP.find((p) => p.slug === slug)!;

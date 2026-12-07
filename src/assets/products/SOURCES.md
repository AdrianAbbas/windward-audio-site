# Product image sources

Product art copied from the developer's own plug-in repositories (read-only, committed snapshots read on 2026-12-07). All of it is original: Blender renders and interface captures made by those repositories' scripts (see each repo's `docs/ART_SOURCES.md`). Converted to WebP (quality 88). The painted LIGHT SEEKER and DUNGEON CRAWLER scenes (1920×1120 effect windows) are cropped to the top 762 rows, above the plug-in's control strip. WORLDBUILDER's pixel screenshots live in `src/assets/screens/` and `public/images/worldbuilder/`.

| File | Repository | Path | Notes |
|---|---|---|---|
| `vacancy-hospital.webp` | VACANCY | `docs/snapshots/photo-hospital.jpg` | |
| `vacancy-pool.webp` | VACANCY | `docs/snapshots/photo-pool.jpg` | |
| `vacancy-mall.webp` | VACANCY | `docs/snapshots/photo-mall.jpg` | |
| `vacancy-hotel.webp` | VACANCY | `docs/snapshots/photo-hotel.jpg` | |
| `vacancy-subway.webp` | VACANCY | `docs/snapshots/photo-subway.jpg` | |
| `vacancy-office.webp` | VACANCY | `docs/snapshots/photo-office.jpg` | |
| `vacancy-school.webp` | VACANCY | `docs/snapshots/photo-school.jpg` | |
| `vacancy-ui.webp` | VACANCY | `docs/snapshots/vacancy-main.jpg` | the instrument window (current name in the wordmark) |
| `vacancy-fx-ui.webp` | VACANCY | `docs/snapshots/vacancy-fx.jpg` | the effect window, resized to 1440 wide |
| `light-map.webp` | LIGHT SEEKER | `docs/snapshots/map.jpg` | cropped; same as `hotfix-map/map-after.jpg` |
| `light-gates-of-dawn.webp` | LIGHT SEEKER | `docs/snapshots/celestial-citadel-gates-of-dawn.jpg` | cropped |
| `light-nave.webp` | LIGHT SEEKER | `docs/snapshots/golden-cathedral-nave-of-light.jpg` | cropped |
| `light-butterfly-glade.webp` | LIGHT SEEKER | `docs/snapshots/blossom-meadow-butterfly-glade.jpg` | cropped |
| `light-ui.webp` | LIGHT SEEKER | `docs/snapshots/instrument-window.png` | the instrument window |
| `light-fx-ui.webp` | LIGHT SEEKER | `docs/snapshots/map.jpg` | the whole effect window, resized to 1440 wide |
| `dungeon-map.webp` | DUNGEON CRAWLER | `docs/snapshots/painted/map.jpg` | cropped |
| `dungeon-boss-lair.webp` | DUNGEON CRAWLER | `docs/snapshots/painted/dungeon-final-boss-lair.jpg` | cropped |
| `dungeon-great-hall.webp` | DUNGEON CRAWLER | `docs/snapshots/painted/castle-great-hall.jpg` | cropped |
| `dungeon-treasure-room.webp` | DUNGEON CRAWLER | `docs/snapshots/painted/dungeon-treasure-room.jpg` | cropped |
| `dungeon-ui.webp` | DUNGEON CRAWLER | `docs/snapshots/hissfix/hiss-instrument-window.png` | build 3: GRIT, WARMTH, AIR, MONO |
| `dungeon-fx-ui.webp` | DUNGEON CRAWLER | `docs/snapshots/hissfix/hiss-fx-window.png` | build 3 |
| `dungeon-warmth-controls.webp` | DUNGEON CRAWLER | `docs/snapshots/hissfix/hiss-fx-controls-2x.png` | the four controls, 2x |

Open Graph images (`public/og/home.jpg`, `vacancy.jpg`, `light-seeker.jpg`, `dungeon-crawler.jpg`, `default.jpg`, 1200×630) are made from these files by `npm run og` (`scripts/make-og-image.mjs`).

The latest CI artifacts were not used: the committed snapshots above are the newest captures of each interface (VACANCY's carry the current name; DUNGEON CRAWLER's `hissfix/` captures are from build 3, the newest).

# GTA6 Atlas

> The premium interactive intelligence platform for Grand Theft Auto VI.

A production-grade Next.js application providing an interactive map, structured database, and SEO-ready content pages for Rockstar's upcoming title. Built to scale from 50 entries to 50,000 without architectural changes.

---

## Quick start

```bash
# 1. Install
npm install

# 2. Run dev server
npm run dev

# 3. Open
open http://localhost:3000
```

That's it. No API keys, no environment setup — the default Leaflet + CARTO tile layer needs nothing.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Next.js dev server on port 3000 |
| `npm run build` | Production build |
| `npm run start` | Run production build locally |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript strict check |

---

## Tech stack

- **Next.js 14** — App Router, server components, ISR
- **TypeScript** — strict mode
- **Tailwind CSS** — custom Vice-City design tokens
- **Zustand** — map state (filters, selection, URL sync)
- **Leaflet + react-leaflet-cluster** — interactive map with clustering
- **Radix UI + cmdk** — accessible command palette (⌘K search)
- **lucide-react** — icons

Deliberately omitted: ORMs, auth libs, analytics SDKs, state management beyond Zustand. Add when needed.

---

## Project structure

```
gta6-atlas/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (fonts, header, footer)
│   ├── page.tsx                  # Homepage
│   ├── not-found.tsx             # 404
│   ├── loading.tsx               # Loading skeleton
│   ├── globals.css               # Design tokens, Leaflet overrides
│   ├── sitemap.ts                # Dynamic sitemap (all entities)
│   ├── robots.ts
│   ├── map/page.tsx              # Interactive map (client-only Leaflet)
│   ├── locations/
│   │   ├── page.tsx              # Category listing
│   │   └── [slug]/page.tsx       # Detail page (ISR)
│   ├── vehicles/ …               # Same pattern
│   ├── weapons/ …
│   ├── characters/ …
│   ├── activities/ …
│   └── api/
│       ├── search/route.ts       # GET /api/search?q=…
│       └── entities/route.ts     # GET /api/entities?type=…
│
├── components/
│   ├── ui/                       # Primitives (Button, Card, Input)
│   ├── layout/                   # Header, Footer
│   ├── home/                     # Homepage-specific (CategoryTile, HeroMap)
│   ├── entity/                   # EntityCard, EntityDetail, CategoryShell
│   ├── map/                      # MapExperience, MapSidebar, DetailPanel, MiniMap
│   └── search/                   # CommandMenu (⌘K)
│
├── lib/
│   ├── types.ts                  # Entity schema — the single source of truth
│   ├── utils.ts                  # cn(), formatters, colour helpers
│   ├── data/
│   │   └── repository.ts         # All data access goes through here
│   └── hooks/
│       └── use-map-store.ts      # Zustand map state
│
├── data/
│   └── entities/                 # JSON data (swap for Supabase later)
│       ├── locations.json
│       ├── vehicles.json
│       ├── weapons.json
│       ├── characters.json
│       └── activities.json
│
├── public/
│   └── images/                   # Entity images (add your own)
│
└── tailwind.config.ts            # Design tokens
```

---

## Architecture

### The repository pattern

Every data read in the app goes through `lib/data/repository.ts`. Pages and components **never** import JSON files directly.

```ts
// ✅ Do
import { getLocations, getEntityBySlug } from '@/lib/data/repository';

// ❌ Don't
import locations from '@/data/entities/locations.json';
```

This means migrating to Supabase is a single-file change — replace the loader functions with Supabase queries, keep the public API identical, done.

### Entity schema

All entities share a common `EntityBase` (id, slug, name, type, category, description, image, tags, coordinates, related, updatedAt, featured, seo) and extend it with type-specific fields:

- **LocationEntity** — `category`, `openHours`, `access`
- **VehicleEntity** — `manufacturer`, `topSpeed`, `price`, `stats {speed, acceleration, handling, braking}`
- **WeaponEntity** — `damage`, `fireRate`, `range`, `ammoCapacity`, `unlockedBy`
- **CharacterEntity** — `role`, `affiliation`, `voiceActor`
- **ActivityEntity** — `difficulty`, `rewardCash`, `rewardXp`, `duration`

See `lib/types.ts` for the complete schema.

### Adding new data

**For a single entry**, append to the relevant JSON file:

```json
{
  "id": "loc-015",
  "slug": "my-new-location",
  "name": "My New Location",
  "type": "location",
  "category": "landmark",
  "description": "…",
  "image": "/images/loc-mine.jpg",
  "tags": ["tag1", "tag2"],
  "region": "vice-city",
  "coordinates": { "lat": 25.78, "lng": -80.13 },
  "updatedAt": "2026-04-20"
}
```

The TypeScript compiler will enforce the schema. New entries appear automatically on the map, in category listings, in search, and in the sitemap.

**For bulk additions**, consider writing a small Node script in `scripts/` that generates the JSON — or move to Supabase (below).

### Migrating to Supabase

When you outgrow JSON:

1. Create one table per entity type (`locations`, `vehicles`, etc.) matching the TypeScript interfaces
2. Create a `search_entities` Postgres function or use `pg_trgm` for fuzzy search
3. In `lib/data/repository.ts`, replace the JSON imports with Supabase queries:
   ```ts
   export async function getLocations(): Promise<LocationEntity[]> {
     const { data } = await supabase.from('locations').select('*');
     return data ?? [];
   }
   ```
4. Page functions become `async` — Next.js server components handle this natively
5. Mark category and detail pages with appropriate `revalidate` times for ISR

No other code changes required.

---

## The interactive map

The map is the product's core feature and lives at `/map`.

**Rendering**: Leaflet is loaded client-side only via `next/dynamic` with `ssr: false`. The tile layer is CARTO's free dark basemap, filtered client-side for a deeper Vice-City blue.

**Marker system**:
- Custom SVG markers coloured by entity type (pink/cyan/amber/violet/lime)
- Clustering via `react-leaflet-cluster` with a custom cluster icon
- Pulse animation on markers, stronger for the currently-selected entity
- Click → opens side panel → `select(id)` in Zustand → map flies to coordinates

**State**: `useMapStore` (Zustand) holds `activeTypes`, `activeRegions`, `query`, `selectedId`.

**URL sync**: The map serialises its state into the URL on every change (`/map?types=location,vehicle&regions=vice-city&id=loc-001`) so views are shareable and bookmarkable.

**Adding a custom game map**: Replace the CARTO `TileLayer` URL with your own tiles. The component expects a standard XYZ tile server. For a real GTA VI map, you'd tile a high-res game map and serve it from a CDN — the same Leaflet code works, just pointed at different tiles.

---

## Design system

Defined entirely in `tailwind.config.ts` and `app/globals.css`. No Figma file, no ambiguity.

**Palette**:
- `ink-950 … 500` — warm near-blacks (not pure black — purples, mauves, deep indigos)
- `neon-pink` (`#ff2e93`) — dominant accent
- `neon-cyan` (`#22e9ff`) — secondary accent
- `neon-amber`, `neon-violet`, `neon-lime` — rarity / category colour-coding

**Typography**:
- Display: **Space Grotesk** (700/800 weight, tight tracking) — all headings, hero titles
- Body: **Inter**
- Mono: **JetBrains Mono** — coordinates, version numbers, HUD elements

**Components utilities** (in `globals.css`):
- `.glass` / `.glass-strong` — blurred translucent surfaces
- `.neon-border` — gradient 1px border via mask composite
- `.chip` / `.chip-neon` — pill badges
- `.hero-title` — gradient-clipped heading style
- `.scanlines` / `.noise` — atmospheric overlays

**Motion**: Reveal animations staggered via `animation-delay` inline styles. Scan lines and float animations defined as Tailwind keyframes. No Framer Motion — not needed.

---

## SEO

- Dynamic `<title>` and `<meta>` per page via Next.js Metadata API
- Dynamic sitemap at `/sitemap.xml` generated from all entities
- `robots.txt` at `/robots.txt`
- JSON-LD structured data (`schema.org/Thing`) embedded on every detail page
- All URLs are clean, lowercased, hyphenated slugs
- `generateStaticParams` pre-renders every entity page at build time with `revalidate = 3600` for ISR

---

## Monetisation

Ad slot placeholders are already in place (homepage sidebar, map sidebar, detail pages). They're rendered as bordered dashed boxes — swap them for your ad network's code. Affiliate links can be added to vehicle and weapon detail pages (e.g., merch, guides, peripherals).

Payments are deliberately not implemented. When you're ready, Stripe slots in through a `/api/checkout` edge route.

---

## Future expansion

The architecture already supports the following without major refactor:

- **User accounts** — add a Supabase `auth` client and wrap `app/layout.tsx` in a provider
- **Progress tracking** — new table (`user_entity_progress`), add a toggle component to `EntityDetail`
- **Saved maps** — serialise the current `MapStore` state to a Supabase row
- **Comments** — new table + moderation workflow
- **Admin dashboard** — new route group `(admin)` gated by role check

---

## Deployment

### Vercel (recommended)

1. Push this repo to GitHub
2. Import it in the Vercel dashboard
3. Framework preset: **Next.js** (auto-detected)
4. Environment variables: none required for the JSON version
5. Deploy

Build time for a ~50-entry site is about 30 seconds. Every entity route is statically generated.

### Self-hosted

```bash
npm run build
npm run start
```

Runs on port 3000. Put it behind a reverse proxy of your choice.

---

## Licence & disclaimer

This project is not affiliated with Rockstar Games, Take-Two Interactive, or any related entity. All GTA VI trademarks and character names belong to their respective owners. This is a fan-made intelligence platform built for the community.

The code in this repository is yours to extend, deploy, and commercialise.

# Bhatia Photostat & Stationers — Landing Page

A single-page, premium marketing site built with Next.js (App Router),
Tailwind CSS, Framer Motion, and Lucide icons.

## Design notes

- **Palette**: deep navy (`#0B1E3D`), gold/amber (`#C9A227`), warm paper
  white (`#F8F6F0`) — evokes trust and legacy without feeling corporate-cold.
- **Type**: Manrope (bold display headings), Inter (body), IBM Plex Mono
  (small caps labels, the "ledger" eyebrows, and the stamp text) — the
  monospace nods to bill books and typed ledgers, which is the shop's
  own vernacular.
- **Signature element**: a rotating rubber-stamp seal in the hero, and a
  repeating row of "punched binding holes" (`BindingEdge.tsx`) used as the
  section divider throughout the page — a direct visual reference to the
  shop's specialty in book binding, instead of a generic wave/angle divider.
- **Services section**: implemented as interactive tabs (Category A–D from
  the brief) rather than one long grid, so the "massive service list" stays
  organized and scannable.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Structure

```
app/
  layout.tsx      # fonts + metadata
  page.tsx        # assembles all sections
  globals.css     # base styles, binding-edge SVG utility, focus states
components/
  Navbar.tsx
  Hero.tsx
  LegacyBanner.tsx
  Services.tsx
  ContactActions.tsx
  Footer.tsx
  BindingEdge.tsx # the signature divider
lib/
  data.ts         # contact links + service category data
```

## Notes on the contact & map details

- WhatsApp, `tel:` links, and the printer director number are wired up
  exactly as specified in the brief, in `lib/data.ts` (`CONTACT` object) —
  update them there if a number ever changes.
- The footer map is an embedded Google Maps iframe pointed at the shop's
  coordinates. If you'd prefer the exact interactive "place" card (with
  reviews/photos) instead of a plain pin, you can swap the `mapEmbedSrc`
  in `lib/data.ts` for a Google Maps **Embed API** URL using your own API
  key — the current version works with no key required.

## Respecting reduced motion

All Framer Motion entrance animations are simple opacity/transform fades,
and `globals.css` collapses animation/transition durations under
`prefers-reduced-motion: reduce`.

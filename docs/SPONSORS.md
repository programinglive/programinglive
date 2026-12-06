# Sponsor acknowledgements

ProgramingLive thanks the organizations that keep this open-source work maintainable. Sponsorships are acknowledgements, not endorsements of our curriculum, and they never buy influence over what we publish.

## Current sponsors

| Sponsor | Support | Links | Acknowledged on |
|---------|---------|-------|-----------------|
| kenari | kenari Grant: free AI platform access for open-source projects | [kenari.id](https://kenari.id), [grant.kenari.id](https://grant.kenari.id/) | Both homepages, both open-source pages, site footer |

## Where the code lives

| Path | Purpose |
|------|---------|
| `data/sponsors.ts` | Sponsor names, asset paths, bilingual copy, and links |
| `components/Sponsors.tsx` | `SponsorCard` for page sections and `SponsorFooterCredit` for the footer |
| `public/brand/` | Official sponsor artwork, used unmodified |
| `tests/kenari-sponsor.test.js` | Regression coverage for assets, links, brand rules, and placement |

## kenari assets and brand rules

Assets were downloaded on 5 December 2026 from the official media kit at <https://kenari.id/docs/media-kit>:

| File | Source | Intrinsic size |
|------|--------|----------------|
| `public/brand/kenari-lockup.png` | <https://kenari.id/brand/lockup.png> | 1600 x 500 |
| `public/brand/kenari-mark.png` | <https://kenari.id/brand/mark.png> | 512 x 512 |
| `public/brand/kenari-lockup.svg` | <https://kenari.id/brand/lockup.svg> | 116 x 28 viewBox, reference only |

Reuse rules from the media kit:

- The name is always lowercase `kenari`, never `Kenari` or `KENARI`.
- The wordmark is ink `#241F1B` with a brick `#B5362A` square; the whole word is never brick.
- Text on a brick background uses `#FFF4F0`, not pure white.
- No gradients, shadows, skewing, or recoloring.
- Keep clear space around the logo at least as tall as the accent square. The PNG lockup already includes that padding, so render it at its natural aspect ratio (`h-11` or `h-14` with `w-auto`).
- Palette used by the card: canvas `#FBF6EE`, surface `#FFFFFF`, ink `#241F1B`, soft ink `#6B5D51`, line `#ECDFD2`, brick `#B5362A`, on-brick `#FFF4F0`.

The SVG lockup draws its wordmark with a `<text>` element that depends on the Archivo webfont. The site ships the official PNG so every visitor sees the canonical letterforms without loading another font. Keep both files in place; use the PNG for rendering.

## Adding or updating a sponsor

1. Download the official artwork into `public/brand/` and keep the publisher's file names or prefix them with the sponsor slug.
2. Add or edit the entry in `data/sponsors.ts`. Keep links on HTTPS.
3. Confirm the acknowledgement is honest: no invented plan tiers, durations, or impact numbers.
4. Run `npm test` and `npm run build`.
5. Check the homepage, the open-source page, and the footer at a 375px phone viewport and at desktop width. There must be no horizontal scroll and every link needs a 44px touch target.

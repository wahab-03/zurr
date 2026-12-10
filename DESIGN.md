# ZURR — Zur Restaurant UI Design System

## Art direction

The design is intended to feel like an elevated charcoal-kabab restaurant rather than a generic food-delivery template. The foundation is warm ivory and deep existing restaurant palette; brass and muted terracotta are controlled accents. Food imagery is used as a visual reference; linked photos are not represented as verified photos of ZURR servings. Typography and whitespace carry the luxury tone, while animation stays restrained and functional.

## Tokens

| Token | Value | Role |
|---|---|---|
| `--brand` | `#31533F` | Forest green actions and active filters |
| `--brand-deep` | `#20372B` | Deep green surfaces and high-emphasis states |
| `--brand-soft` | `#E3EADF` | Soft green contrast |
| `--page` | `#F6F1E9` | Warm ivory page surface |
| `--surface` | `#FCF9F4` | Raised sections and sticky header |
| `--card` | `#FFFDF8` | Product and category cards |
| `--ink` | `#1B251F` | Primary text |
| `--muted` | `#68716B` | Secondary text |
| `--line` | `#E2D9CA` | Borders |
| `--brass` | `#B38A52` | Restrained premium accent |
| `--terracotta` | `#A94E35` | Warm accent for selected details |

## Typography

- Display headings: **Cormorant Garamond**, 500–700; large editorial scale, tight leading and restrained italic emphasis.
- Body, labels and controls: **Manrope**, 400–800; legible and contemporary.
- Navigation and metadata: compact uppercase labels with generous letter spacing; body copy remains at readable sizes.

## Layout and spacing

- Main container: `max-width: 1600px`; side padding uses `clamp(16px, 3vw, 48px)`.
- Spacing follows a 4px rhythm with generous desktop section padding and tighter but readable mobile rhythm.
- Sticky navigation uses an ivory translucent surface, thin divider and soft shadow.
- Four Explore Our Menu category tiles lead into matching Menu filters; the full Menu page provides the additional category pills and search.

## Components and motion

- Primary actions use rounded, confident shapes and subtle depth; secondary links remain visually quieter.
- Product cards use large food photography, restrained badges, strong names, transparent price states, a restrained 3D perspective lift and a soft photo-light overlay. This remains hover-only on pointer devices; touch devices avoid false tilt states.
- The Cart count is the single header entry point to the order drawer. Adding a priced item opens the same drawer immediately. The desktop Sign In beside Contact is removed; the existing mobile-menu Sign In remains.
- Cart uses a small ember-red light that travels around the pill border using the same `offset-path` motion technique as the Kiaan reference, adapted to ZURR styling.
- The order drawer lists items, provides removal controls and suggests optional price-known menu pairings. It is keyboard-accessible and can be dismissed with Escape or the backdrop.
- A right-side WhatsApp action opens a prefilled restaurant chat.
- Motion uses existing GSAP/Lenis plus CSS transitions; the menu photography and real menu information remain primary. `prefers-reduced-motion` is respected. Menu images use `referrerPolicy="no-referrer"` to reduce third-party hotlink rejection for localhost/deployed domains.

## Responsive behaviour

| Component | Mobile | Tablet | Desktop |
|---|---|---|---|
| Product cards | 2 columns; single column on narrow 360px screens | 2 columns | 4 columns |
| Explore categories | 2 columns | 3 columns | 5 columns |
| Footer | 1 column | 2 columns | 4 columns |
| Platter builder | 1 column | 1 column | 2 columns |
| Cart drawer | Full-width sheet | Up to 470px | Up to 470px |

## Page architecture

Each destination is an independent React module under `src/pages/` and has a matching HTML entry point. `src/App.jsx` chooses the current route; `src/siteShared.jsx` contains shared navigation, Cart drawer, menu data, footer and reusable sections. Native links preserve page URLs and direct navigation.

## Content and system boundaries

The current catalogue contains 43 entries across eight categories, compiled from publicly accessible ZURR listings, public restaurant coverage and published Iftar/Suhoor platter details. It is not confirmed to be the complete or current official menu because the supplied Facebook page and a complete official menu file were not accessible during this update. Only publicly stated prices are shown; unverified prices are marked Ask for price. Menu images are illustrative third-party references, not confirmed photographs of ZURR servings. Remote photo hosts may change or block hotlinking; each card falls back to a dish-name treatment rather than substituting an unrelated dish image.

The Cart and reservation flows are enquiries that open WhatsApp; the restaurant must confirm final availability, price and booking. Sign In is a local guest profile, not server-side authentication.

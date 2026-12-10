# ZURR — Zur Restaurant Website

A responsive Vite + React restaurant website adapted for **ZURR (Zur Restaurant)** in Shantinagar, Dhaka. The existing visual design, page structure, component layout and customer-facing features have been retained while the restaurant content, menu data, contact information and external links have been replaced.

For the exact GitHub push and Vercel setup steps, see [`PUSH-TO-GITHUB-VERCEL.md`](./PUSH-TO-GITHUB-VERCEL.md).

## Project routes

- `/` — Home, favourites, menu categories, dish selector, restaurant story, reviews and reservation request
- `/menu` — searchable menu grouped by category
- `/about` — restaurant information
- `/contact` — address, phone, directions and table request
- `/cart` — selected dishes and order enquiry
- `/orders` — local order enquiry history
- `/help` and `/faq` — FAQs
- `/privacy-policy`, `/terms` and `/terms-and-conditions` — site information pages

## Restaurant details

- **Name:** ZURR (Zur Restaurant)
- **Address:** Flat 3F (2nd Floor), Sheltech Astra, House 158, Shantinagar Road, Dhaka 1217, Bangladesh
- **Phone:** +880 1894-648939
- **Opening hours in public listings:** Sunday–Thursday and Saturday, 1:00 PM–12:00 AM; Friday, 2:00 PM–12:00 AM. Confirm directly before visiting.
- **Facebook:** https://www.facebook.com/p/ZURR-61581395505459/
- **Google Search:** https://www.google.com/search?q=zur+restaurant
- **Instagram profile referenced in public ZURR posts:** https://www.instagram.com/zurrbangladesh/

## Menu data and price accuracy

The project contains 43 menu entries organised into eight categories. They are compiled from publicly accessible ZURR listings and published menu/restaurant coverage, including the 2026 Iftar and Suhoor platter descriptions. **This is not confirmed to be ZURR's complete or current official menu.** The exact full official menu could not be retrieved from the supplied Facebook page in this environment.

Prices are included only where a public source explicitly stated an amount. Other dishes show **Ask for price** rather than an invented price. Published menu prices may change; service charge and VAT may apply to platters. The restaurant should confirm current availability and final prices before accepting an order.

Menu photographs are illustrative food references sourced from their respective pages; they are not represented as verified photos of ZURR's own plated servings. Image URLs need an internet connection and remain subject to the original owners' rights.

## Deploy to GitHub and Vercel

This repository is configured for Vercel deployment from the project root (the folder containing `package.json`, `index.html`, `src/` and `vercel.json`). Upload or push the **contents** of this folder to the GitHub repository root; do not upload the ZIP as a nested project folder, and do not commit `node_modules/` or `dist/`.

The included `vercel.json` first removes any stale `node_modules/`, installs development dependencies cleanly, runs the project checks, builds the Vite site and publishes `dist/`. The Vite CLI is launched through Node directly in the `dev`, `build` and `preview` scripts, avoiding reliance on the executable bit of `node_modules/.bin/vite` that caused the Vercel exit-code-126 error. Vercel's Node runtime is pinned to the supported 22.x line. This ZIP does not include `node_modules/`; Vercel installs it during deployment.

Before the first push, run `npm install` locally once and include the generated `package-lock.json` in the GitHub commit for reproducible dependency resolution. After pushing to the connected `main` branch, Vercel should build automatically. In Vercel Project Settings, keep the Root Directory set to the repository root and avoid a separate Install or Build Command override that conflicts with `vercel.json`.

## Run locally

Requirements: Node.js 20.19 or later and npm.

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

Run source/data checks with:

```bash
npm run check
```

## Customer flow notes

- Cart, menu cards, dish selector, reservation modal, FAQ, WhatsApp order enquiry, and local order-history features are retained.
- Orders and reservations are enquiry flows. Opening WhatsApp does not confirm that ZURR accepted an order or reservation.
- Items without a known published price remain addable as enquiries and are clearly marked **Ask for price**. The cart subtotal excludes those unpriced items until ZURR confirms the price.
- Sign In remains a local customer-details helper; it is not a secure account or OTP authentication system.

## Data sources

See [`docs/ZURR-RESTAURANT-DATA-SOURCES.md`](./docs/ZURR-RESTAURANT-DATA-SOURCES.md) for the public references used and the limits of the available data.

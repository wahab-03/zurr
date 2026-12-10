# Changelog — menu photo audit and footer cleanup — 6 December 2026

## Menu and photo audit

- Audited all 101 menu names, item IDs, categories, photo URLs and source-page assignments.
- Confirmed there are no exact normalized duplicate menu titles and no repeated image URLs.
- Kept distinct supplied variants such as chicken/beef chap, mutton/beef kacchi, Chinigura/Basmati rice, Kashmiri/plain seekh and Green/Cucumber Salad. No menu item, price, variant or existing good photo was removed.
- Replaced only mismatched or look-alike photos for Chicken Masala Goli Kabab, Beef Kashmeeri Seekh Kabab, Beef Kacchi (Basmati), Green Salad, Thai Rice Bowl, Pineapple/Mango Juice, Papaya Juice, Orange Juice, Fresh Mint Lemonade and Mint Shake.
- Retained the other menu image assignments and the item-specific fallback behaviour.
- Updated `docs/MENU-PHOTO-SOURCES-2026-12-06.md` with the current 101-item image/source mapping and audit notes.

## Footer cleanup

- Removed Shopping Cart and Orders & enquiries from Quick Links.
- Removed the Message on WhatsApp CTA from the footer Contact Us column.
- Kept the dedicated Cart and Orders pages, their functionality, and the separate floating WhatsApp action unchanged.

## Validation

- `npm run check`: **28/28 checks pass**.
- No Vite production build was run in this isolated environment because dependencies are not bundled and external package-host access is unavailable. Run `npm install`, `npm run check` and `npm run build` on the target PC.

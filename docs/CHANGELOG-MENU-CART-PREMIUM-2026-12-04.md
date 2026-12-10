> **Historical release note — superseded by the 6 December 2026 revision.** The current project has the complete 101-item menu and updated Kiaan-style Sign In/footer. See `README.md`, `docs/CHANGELOG-2026-12-06-KIAAN-SIGNIN-FOOTER-101-MENU.md` and `docs/VALIDATION-2026-12-06.md`.

# Menu, Cart and premium frontend pass — 4 December 2026

## Header and Cart

- Removed the duplicate Orders link beside Contact.
- Removed the detached View control that previously appeared beside Cart after an item was added.
- The header is now Sign In → Cart → Order Online. The Cart icon and count are the only header entry point to the order drawer.
- Adding a priced menu item opens the same order drawer immediately. The drawer retains item removal, estimated total, full Cart route and optional add-on recommendations.

## Qureshi menu and photography

- Replaced the earlier mixed 56-item draft with 16 curated Qureshi menu entries.
- Added 16 unique restaurant-specific photo URLs from Qureshi Facebook post mirrors, its public photo gallery and its own Engaze catalogue.
- Checked that all 16 source URLs returned image dimensions in a browser session.
- Kept only listed/snapshot prices; unverified prices display Ask for price.
- Excluded the separate Chicken Morshi card because the Qureshi post located for it shares the Chicken Afghani image and no distinct matching Morshi photo was verified.

## Contact and visual system

- Added a persistent WhatsApp message control on the right edge linked to Qureshi's published restaurant number `+880 1733-488707`.
- Updated the design tokens to forest green, warm ivory, brass and muted terracotta; switched to Cormorant Garamond display type and Manrope body/UI type.
- Refined product cards, headings, CTA hierarchy, mobile text sizes, Cart active state, shadows and focus treatments.
- Kept GSAP/Lenis and the existing cinematic hero/heat videos; avoided adding a heavy WebGL scene where it would distract from food photography.
- Updated favicon and browser theme colour to match the new palette.

## Technical boundary

The add-on experience is curated frontend product pairing from the Qureshi menu list; it is not a server-managed Odoo optional-product API. Cart/WhatsApp order flow remains an enquiry and requires restaurant confirmation.

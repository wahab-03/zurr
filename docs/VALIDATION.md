# Validation — current Qureshi Kabab frontend revision (4 December 2026)

## Project base and scope

This revision uses the latest Qureshi Kabab project as the base. Café Kiaan was inspected only as a design/interaction reference; its source files were not edited or copied into the Qureshi project.

The current pass removes the duplicate Orders link beside Contact and removes the detached View action. Cart is the single header entry point to the order drawer; adding a product opens that same drawer. The menu has been curated to 16 restaurant-specific, photo-backed dishes. A floating WhatsApp message action and a restrained premium visual pass are included. Existing pages, video sections, platter builder, cart, order enquiry flow and legal pages remain in the project.

## Checks completed

- `npm run check`: **80/80** source assertions passed.
- TypeScript parser/transpile syntax inspection: **18** JavaScript/JSX/MJS/config/script files, zero errors.
- PostCSS: `src/styles.css` parsed successfully (**891 CSS rules / 3,125 declarations / 46 at-rules**).
- FFmpeg: hero, smoke and sear MP4s decoded without errors (**3/3**).
- Browser image-load check: **16/16** unique restaurant-specific image URLs loaded in a modern browser session.
- Menu mapping: **16** unique product entries and **16** distinct image URLs; no reused menu-card photo.
- ZIP integrity: checked with `unzip -t` after packaging.

## Not completed / limits

- `npm install` could not reach the npm registry because of DNS/network errors. There is no project `node_modules` folder. `npm run build` was attempted and stopped because Vite is unavailable (`vite: not found`). Do not treat source validation as a successful production build.
- The local Qureshi Vite site could not be rendered in a local Chromium browser in this environment. No desktop/mobile localhost screenshots or complete click-through regression test are claimed.
- Qureshi's public Engaze storefront currently displays **Order taking is off**. Its public catalogue was read only; no orders were submitted and no store data was changed.
- The add-on layer is a curated frontend recommendation map. It is not connected to Odoo `optional_products` or a live Engaze backend. The website prepares WhatsApp order enquiries; the restaurant confirms availability, final prices and acceptance.
- Customer Sign In remains a device-local guest profile, not password/OTP authentication. Orders are local enquiry history, not live restaurant order tracking.

The archive is the complete current source project, not a patch. The remaining pre-deployment step is to install dependencies and run the production build on the user's development PC.

> **Historical release note — superseded by the 6 December 2026 revision.** The current project has the complete 101-item menu and updated Kiaan-style Sign In/footer. See `README.md`, `docs/CHANGELOG-2026-12-06-KIAAN-SIGNIN-FOOTER-101-MENU.md` and `docs/VALIDATION-2026-12-06.md`.

# Qureshi Kabab project validation — 4 December 2026 (latest revision)

## Completed checks (4 December source revision)

- `npm run check`: **80/80** project source assertions pass.
- TypeScript JSX/JavaScript syntax inspection: **18 source/config/script files**, zero parse/transpile errors.
- PostCSS stylesheet parse: **891 CSS rules, 3,125 declarations and 46 at-rules**; parse succeeded.
- Browser image-load check: **16/16** unique Qureshi Facebook-post, public gallery and restaurant-owned catalogue photo URLs loaded successfully in a modern browser session on 4 December 2026.
- Menu image mapping is unique: 16 product entries use 16 distinct photo sources. When a remote host later blocks an image, the card renders a dish-specific fallback rather than another dish's photo.
- FFmpeg full decode: hero, smoke and sear MP4 files decoded without errors (**3/3**).
- Project ZIP integrity is checked with `unzip -t` after packaging.

## Environment limitations

- The production build could not run: this runtime has no project `node_modules`, and `npm run build` stopped with `vite: not found`. The earlier `npm install` attempt could not reach the npm registry because of DNS/network errors. Run `npm install` and `npm run build` on the development PC before deployment.
- The local Qureshi Vite app was not available in a local Chromium runtime during this task. No desktop/mobile rendered screenshot or full local checkout test is claimed. The 16/16 image check was performed against the public photo URLs in a browser, not against the locally running Vite app.
- Qureshi's public Engaze ordering storefront currently says **Order taking is off**. Only its read-only catalogue was inspected; no order or store data was changed.

## Functional boundaries (4 December source revision)

- At the 4 December checkpoint, the header utility row was recorded as Sign In → Cart → Order Online. This historical state was superseded on 5 December: the redundant desktop Sign In beside Contact is now removed; the mobile-menu Sign In remains. The current desktop order is Cart → Order Online.
- Add-on suggestions are curated frontend pairings from Qureshi menu items. They are not server-managed Odoo optional products.
- The floating WhatsApp button opens a prefilled chat to +880 1733-488707. The order drawer prepares an enquiry; WhatsApp sends only after the customer chooses to send, and the restaurant confirms final pricing and availability.
- Sign In stores a guest name/mobile number locally on the device. There is no password/OTP authentication backend.
- The menu is a **16-item curated, photo-backed selection**, not an exhaustive copy of the ReserveIt listing. Only verified matching restaurant photos are used; unverified prices display **Ask for price**.

## Delivery status

At the 4 December checkpoint, 80 project assertions and its parser checks passed. See the 5 December follow-up below for the latest source validation and build result.


## 5 December follow-up changes

- Removed the desktop Sign In button beside Contact. The separate Sign In option in the mobile navigation remains.
- Added a Qureshi ember-red moving light strip around the Cart pill using the Kiaan reference `offset-path: inset(...)` technique and the same 1.8-second motion timing.
- Added restrained perspective depth to menu cards, the photo-led platter preview, category tiles and craft image tiles. Touch/coarse-pointer and reduced-motion modes reset/limit these effects.
- Set menu and platter images to `referrerPolicy="no-referrer"` so external Facebook/gallery mirrors and Qureshi catalogue hosts do not receive a localhost/deployment Referer value that may trigger hotlink filtering. Existing dish-specific `onError` fallbacks remain.
- Styled the platter preview title/options/photo-caption layers explicitly; no cartoon plate, skewer meshes or heavy WebGL content was reintroduced.
- Latest source assertions: **86/86 pass**. TypeScript syntax transpilation: **17/17 source files, zero diagnostics**. PostCSS: **932 CSS rules, 3,314 declarations and 51 at-rules parsed successfully**. A fresh browser check loaded all **16/16** unique menu image URLs with `no-referrer`.
- `npm run build` was attempted and remains blocked because Vite is not installed in this environment (`vite: not found`). The local Vite site could not be run for a rendered desktop/mobile acceptance test.

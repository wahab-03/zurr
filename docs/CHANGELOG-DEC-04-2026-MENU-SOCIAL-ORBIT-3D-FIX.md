> **Historical release note — superseded by the 6 December 2026 revision.** The current project has the complete 101-item menu and updated Kiaan-style Sign In/footer. See `README.md`, `docs/CHANGELOG-2026-12-06-KIAAN-SIGNIN-FOOTER-101-MENU.md` and `docs/VALIDATION-2026-12-06.md`.

> **Historical revision only — superseded by `CHANGELOG-MENU-CART-PREMIUM-2026-12-04.md`.** The 56-item draft, Orders border animation and detached Cart View described below are not in the current implementation. The latest header has no Orders link beside Contact and no detached View action; the curated menu now has 16 distinct-photo entries.

# Revision — 4 December 2026: Qureshi menu photography, Orders border-light, cart view and add-ons

## Navigation and order review

- Removed the phone-number action from the top navigation; the telephone number remains on Contact/Footer pages.
- Matched Café Kiaan's inspected desktop utility order: **Sign In → Orders → Cart → View → Order Online**. `View` appears only when the cart contains at least one item.
- The Orders link uses the same 1.8-second `offset-path: inset(0 round 9999px)` moving border-light technique found in Café Kiaan's source CSS, recoloured to Qureshi ember red. This is a light strip travelling around the rounded outline, not a circular orbit or rotating text badge.
- Orders, Sign In and current-order View remain reachable from the mobile navigation without forcing the desktop utility row to overflow.

## Cart drawer and add-on recommendations

- A priced product's **Order** action adds the item to the existing cart and opens the right-side order drawer.
- The header **View** action opens the same drawer.
- The drawer shows selected dishes, optional add-on labels, item estimates, remove actions and an estimated total; it links to the existing full Cart page.
- Up to three complementary add-ons are suggested from `ADDON_PAIRS` and the existing `menuItems` catalogue. Items already in the cart and items without a listed price are excluded; no add-on is added without an explicit customer click.
- The drawer includes dialog semantics, focus management/trapping, Escape-to-close and body-scroll locking.
- Café Kiaan's Odoo-backed optional-product flow was used as a UX reference only. Qureshi does not have the same Odoo `optional_products` API in this frontend project, so recommendations are curated frontend pairings, not server-managed options.

## Qureshi menu catalogue and real photos

- The Menu contains **56 curated entries** from the public online menu listing, Qureshi public social posts, its public photo gallery and its own read-only Engaze catalogue.
- 15 photo URLs from these restaurant-specific sources were tested in a browser and loaded successfully. The mapped dishes show matching public photos; menu items with no matching checked photo show a dish-specific editorial placeholder, not one repeated generic image.
- Five products from Qureshi's own Engaze public catalogue were added with matching images: Qureshi Shahi Haleem Beef, Alu Chop (1 pc), Laccha Paratha, Zeera Pani and Zilapi. The public read-only response did not include item prices, so these are shown as **Ask for price**.
- `Explore the Menu` retains exactly five homepage shortcuts: Chicken Kabab, Beef Kabab, Mutton, Platters and Biryani. The full category filter remains on the Menu page.
- Research sources and photo URL mappings are recorded in `MENU-SOCIAL-RESEARCH-2026-12-04.md`.

## Platter Builder

- The cartoon plate, cartoon meat/skewer overlay and previous WebGL scene are removed.
- The photo-led preview reads the selected kabab from the same `menuItems` catalogue used by the Menu page. Its image changes with the selection; unavailable/broken photos switch to a dish-specific typographic fallback.
- Bread, spice and dip selections continue to appear in the platter detail added to the cart.

## Validation status

- `npm run check`: 78/78 assertions passed.
- TypeScript parser/transpile syntax inspection: 18 files, zero errors.
- PostCSS: 901 CSS rules / 3,237 declarations parsed successfully.
- 15/15 checked Qureshi social/gallery/Engaze photo URLs loaded successfully in a browser session.
- `npm run build` could not run because Vite is not installed in this runtime and npm registry access previously timed out. Local Chromium rendering for this Vite project was not available; no local screenshot or complete UI interaction test is claimed.

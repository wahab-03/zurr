# Changelog — 6 December 2026

## 101-item menu expansion

- Replaced the earlier 16-item curated menu with the complete 101-item list supplied by the restaurant owner.
- Preserved the supplied sequence and display numbers, including 44/A, 63/A and 83/A.
- Added all 20 menu sections and 139 serving/portion/choice price options.
- Added a selection control for multiple sizes, portion counts and flavour/protein choices. The selected option label and price now carry through to the Cart drawer and order enquiry.
- Kept legacy item IDs used by Home Best Sellers, existing cart add-ons and the platter configurator.
- Added a unique Google Images result for every dish and a PHOTO SOURCE link on each menu card. Failed image hosts discovered during browser verification were replaced. Each image uses no-referrer loading plus its own item-specific fallback.
- Added `docs/MENU-PHOTO-SOURCES-2026-12-06.md` with all 101 item/image/source mappings.

## Kiaan reference implementation

- Inspected the current live Café Kiaan Sign In treatment. Qureshi's desktop Sign In now uses a text-only rounded control, 16px semibold type and a short underline on hover.
- Kept the existing mobile-menu Sign In entry; the desktop header Sign In is hidden in the compact mobile header to avoid duplicate controls.
- Matched the footer's four-column desktop hierarchy, 16px tracked headings, 16px body links, compact brand text, column/link spacing and full-width bottom band while retaining Qureshi's own logo, contact details, socials and cream/green palette.

## Preservation

- Retained the existing full-width hero film, existing pages/routes, Cart drawer, order enquiry/history, WhatsApp entry point, optional add-ons, platter builder, red moving Cart perimeter light and existing subtle 3D depth treatments.
- No café project files were modified.

## Validation and constraints

- `npm run check`: 25/25 source/project checks pass.
- 101 unique photo URLs were checked in a browser using the same no-referrer image policy used by the site; failing image hosts were replaced before final packaging.
- The images remain remote URLs; the ZIP does not contain the 101 image binaries. Online access and the original image hosts are required to display them. Copyright/reuse permission remains with the original rights holders.
- A Vite production build was not run in the isolated authoring environment because `node_modules` is absent and external package hosts could not be resolved. Run `npm install` and `npm run build` locally before deployment.

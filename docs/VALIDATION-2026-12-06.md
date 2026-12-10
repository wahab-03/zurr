# Validation — 6 December 2026

## Automated source checks

Run from the project root:

```powershell
npm run check
```

Result after the menu-photo and footer cleanup: **28/28 checks pass**. The checks cover:

- All 101 numbered menu entries, ordering, unique IDs, normalized title uniqueness, 20 sections, prices and option variants.
- Unique photo URLs/source pages for all 101 entries, plus distinct source/image assignments for the visually similar or previously mismatched menu pairs.
- Search/count/group rendering, legacy IDs/add-ons/category links, selected-option cart payload, photo source links and image fallbacks.
- Footer Quick Links no longer containing Shopping Cart or Orders & enquiries, and no footer Message on WhatsApp CTA.
- Existing Qureshi branding, contact details, socials, floating WhatsApp action, cart drawer, order history, Kiaan-style Sign In, cart perimeter animation, hero film, mobile/reduced-motion rules and project dependencies.

## Manual menu-photo audit

Reviewed all 101 item names and their image/source mappings. No normalized exact duplicate menu titles or repeated image URLs remain. The closest related menu names were retained where the supplied menu indicates different protein, rice type, flavour or serving style. Ten photos that were mismatched or visually too close to another dish were replaced; unaffected photos were preserved. Full mapping and audit notes are in `MENU-PHOTO-SOURCES-2026-12-06.md`.

The image URLs remain remote and are not packaged as local binaries. The isolated authoring environment cannot fetch every external image host directly because external DNS/network access is restricted. The changed photo selections were reviewed through image-search previews and source pages, but remote-host availability should still be checked from the deployment environment.

## Production build

A Vite production build was not run because `node_modules` is not included in the ZIP and external package-host DNS resolution is unavailable in this environment. After extracting on the target PC, run:

```powershell
npm install
npm run check
npm run build
npm run dev
```

A passing source check is not a production-build result. Test the final build in desktop and mobile browsers before deployment.

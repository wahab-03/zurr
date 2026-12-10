# Qureshi Kabab — menu photos, navigation and platter preview revision

Date: 4 December 2026

## Visible changes

- The homepage `Explore the Menu` category strip now contains exactly five tiles: Chicken Kabab, Beef Kabab, Mutton, Platters and Biryani. The fuller category filters remain on `/menu` so curry and fish entries are still discoverable.
- The main `Signature Kababs` cards now prioritise four dishes with matching public Qureshi social-post images: Chicken Afghani, Beef Boti, Beef Kashmeeri Seekh and Chicken Morshi. Chicken Morshi is a newly included menu entry; no unverified price is shown.
- Additional matching public images are used for Hyderabadi Mutton Biryani, Qureshi Shahi Mutton Kacchi, Chicken Bhuna Khichuri, Chicken Biryani, Chui Jhal and Karai Chicken. Public posts/gallery links are documented in `MENU-SOCIAL-RESEARCH-2026-12-04.md`.
- `DishArt` uses the public image as the primary source, applies a normal cross-origin referrer policy and falls back to the bundled local artwork if the remote image cannot load. External image hosts could not be fetched from this runtime, so the links were not live-tested in the user's browser.
- Product-card Add to Cart payloads now retain the public photo URL when present.
- The first pass briefly used `public/images/qureshi-platter-photography.webp` as a generated poster. That asset has been superseded and removed in the 4 December photo-led revision; the current Builder uses the selected menu item photo and a branded placeholder when no restaurant photo is available.
- The platter poster remains visible after Three.js reports its first rendered frame. The WebGL canvas sits above it with alpha transparency; this prevents the poster from disappearing into a flat green panel if the scene renders without visible geometry. The error fallback still hides a failed canvas while keeping the food image visible.
- The navbar phone number remains removed. Header utility order now follows the current Kiaan live page: Sign In → Orders → Cart → Order Online. The previous 82px red animated Orders ring was removed because it is not present in the inspected live Kiaan markup or in either archived Kiaan ZIP checked.

## Source boundaries

Qureshi's public Reserveit listing contains 123 menu entries; this website intentionally presents a curated 51-item menu. Only published prices are shown; social/gallery-only dishes without a verified current price display “Ask for price”. Nine specific photo matches were found across Qureshi's public post mirror and the public restaurant photo gallery. Other menu entries retain clearly illustrative local fallback artwork rather than being falsely represented by an unrelated restaurant photo.

## Validation

- `npm run check`: 64/64 checks passed.
- TypeScript `transpileModule` syntax validation: 23 JS/JSX/MJS files, zero errors.
- PostCSS parser: stylesheet parsed successfully (793 CSS rules).
- FFmpeg full decode: all three bundled MP4 files passed.
- ZIP integrity: verified after packaging.
- Production Vite build: not run because npm registry DNS failed (`EAI_AGAIN`) and the local npm cache has no `@vitejs/plugin-react` package.
- Real browser screenshot/interactive WebGL validation: not completed; the local headless Chromium process stalled in this runtime. Do not treat the source checks as a substitute for the user's final desktop/mobile browser check.

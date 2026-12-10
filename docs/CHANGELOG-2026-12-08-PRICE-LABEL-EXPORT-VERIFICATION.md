# ZURR build-error correction verification — 2026-12-08

## User-reported build error

Vite reported:

`Multiple exports with the same name "priceLabel"`

The affected source was `src/siteShared.jsx`.

## Confirmed source state in this package

- `priceLabel` is declared as `export function priceLabel(value)` near the top of `src/siteShared.jsx`.
- The grouped export block at the bottom exports shared constants and data only; it does **not** list `priceLabel` again.
- `CartPage.jsx` and `OrdersPage.jsx` import the function directly from `siteShared.jsx`, which is valid because the function declaration is already a named export.

## Verification performed

- `npm run check`: 34 ZURR project checks passed.
- Source scan: exactly one `export function priceLabel` declaration; no grouped `priceLabel` export remains.
- Current ZURR favourites assets remain local in `public/images/`.
- The previous Qureshi hero-video position and single-video structure remain present.
- ZIP integrity is verified after packaging.

## Build limitation

`npm install --no-audit --no-fund` timed out in the packaging environment, so `npm run build` could not be executed here. The user's pasted log is consistent with an older extracted copy: the currently packaged `src/siteShared.jsx` does not contain the duplicate export shown in that log.

## Clean local verification

After extracting this ZIP into a new folder, run:

```powershell
npm install
npm run check
npm run build
npm run dev
```

Do not run commands from an older `zurr-restaurant-website` folder. The current archive contains the corrected `src/siteShared.jsx`.

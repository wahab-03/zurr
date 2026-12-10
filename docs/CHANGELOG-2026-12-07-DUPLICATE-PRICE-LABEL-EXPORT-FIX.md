# Fix: duplicate `priceLabel` export

## Reported issue
Vite dependency scanning and the React/Babel transform failed with:

`Multiple exports with the same name "priceLabel"`

`priceLabel` was already exported at its function declaration near the top of `src/siteShared.jsx`, then was exported a second time in the grouped export list at the end of the same file.

## Change
- Removed `priceLabel` from the grouped export list in `src/siteShared.jsx`.
- Kept `export function priceLabel(value)` unchanged. It remains a named export and can still be imported directly.
- No UI, menu data, layout, route, styling, or feature code was changed for this fix.

## Validation
- `node scripts/check-project.mjs`: all 33 ZURR project checks passed.
- TypeScript parser validation across all `src/**/*.js` and `src/**/*.jsx` files: passed with no syntax/duplicate-export diagnostics.
- Production Vite build: not run in this environment because `npm install --no-audit --no-fund` timed out before dependencies were available.

## Run locally
```powershell
npm install
npm run dev
npm run build
```

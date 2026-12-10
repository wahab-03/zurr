# Platter Builder export fix — 7 December 2026

- Removed the stale `breadOptions` named export from `src/siteShared.jsx`. The option was intentionally removed from the streamlined kabab selector but its export was left behind.
- Kept the active `kebabOptions` export and the single working kabab selection, price, image and cart behaviour unchanged.
- Added a regression check so a removed bread/naan option cannot remain as a dangling export.

# Revision — 4 December 2026

## Base project

This revision starts from the user's earlier `qureshi-kabab-final-revision-2026-12-03.zip` project, not the later premium revision that duplicated the smoke clip inside the process-story panel.

## Video placement correction

- Removed the small `SMOKE · 01` secondary inset video from `04 / THE QURESHI PROCESS` (`KababSearSection`).
- Kept the original `kabab-sear-grill.mp4` film as the only video in that process section.
- Moved the supplied `kabab-smoke-segment.mp4` clip into the `LIVE FIRE STUDY` panel in `KababHeatExperience`.
- Replaced the former SVG grill/patty scene in that panel with the actual smoke clip and an animated thermal HUD. The 158°C → 230°C animation and heat progress remain connected to the video overlay.
- The video is muted, inline and looping; it pauses when it scrolls offscreen, when the tab is hidden, and when reduced-motion preference is enabled.

## Navigation and customer utilities

- Added `Orders` beside `Cart` in the desktop header; both remain available from the mobile navigation menu.
- Added `Sign In`, opening a customer-details panel.
- Because this project has no authentication backend, Sign In currently saves a guest name and mobile number only in this browser. The UI explicitly states that it is not password- or OTP-verified online authentication.
- Added `/orders`, which lists order enquiries prepared in this browser and lets the visitor reopen the corresponding WhatsApp message or remove a local record.
- When an order enquiry is prepared from Cart, the project saves a local copy before opening WhatsApp. It does not claim that a WhatsApp message was sent or that the restaurant accepted the order.
- Updated Privacy Policy copy, FAQ answers, footer quick links, page title and Vite multi-page build inputs accordingly.

## Validation

- `npm run check`: 51 source and integration assertions pass.
- JSX/JavaScript sources were syntax-transpiled with the system TypeScript compiler.
- Stylesheet was parsed using the system PostCSS parser.
- Local MP4s were checked for H.264 stream metadata and complete decoding.
- ZIP archive integrity was checked after packaging.
- A Vite production build/browser screenshot test could not be completed because the npm registry connection timed out and no project `node_modules` were available in the runtime. Test on the target Windows machine after `npm install`.

## Kiaan reference note

The earlier archived reference audit documents the apex `kiaancafe.com` navigation, including order-history/account utilities. A fresh live fetch of `www.kiaancafe.com` failed in this environment, so this revision adapts the documented order/account placement and does not claim pixel-perfect current-site matching.

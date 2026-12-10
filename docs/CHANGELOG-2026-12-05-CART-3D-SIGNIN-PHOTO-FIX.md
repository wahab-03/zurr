> **Historical release note — superseded by the 6 December 2026 revision.** The current project has the complete 101-item menu and updated Kiaan-style Sign In/footer. See `README.md`, `docs/CHANGELOG-2026-12-06-KIAAN-SIGNIN-FOOTER-101-MENU.md` and `docs/VALIDATION-2026-12-06.md`.

# Cart, menu-photo loading and 3D refinement — 5 December 2026

## Header

- Removed only the desktop `header-signin` button that sat beside Contact in the main header. The separate `nav-mobile-signin` button remains.
- The desktop action sequence is Cart → Order Online. The existing Cart button still opens the single order drawer; Cart count, product add, remove, add-on and WhatsApp enquiry behaviour are unchanged.
- Reproduced the Kiaan source's rounded moving perimeter-light technique: `offset-path: inset(0 round 999px)`, a 1.8-second linear offset-distance animation and a 4px light strip. For Qureshi, the glow is ember-red (`#c6382e` with warm coral edges), not Kiaan green. No circular sticker, rotating text or extra Orders control was added.
- Hover fills the pill with a restrained dark ember tone; `prefers-reduced-motion` turns the travelling strip into a static highlight.

## Menu photographs

- Kept the existing 16 curated Qureshi dishes and their one-to-one distinct image URL mapping from Facebook post mirrors, the public restaurant gallery and Qureshi's own Engaze catalogue.
- Changed menu and platter image `referrerPolicy` to `no-referrer`. This prevents third-party hosts from receiving a localhost/deployment origin in their Referer header, which may block their photo hotlink checks. The dish-specific `onError` fallback remains.
- The image URLs remain remote source images; this revision does not claim that 16 image binaries were downloaded into `public/images`. Browser checks on 4 December showed the 16 sources loading at that time. The website still needs an internet connection to display the remote photos.

## 3D and motion refinement

- Menu cards use subtle perspective lift, `preserve-3d`, a thin edge highlight and image depth (`translateZ`) on hover. The food image remains the hero; no decorative dish mesh overlays were introduced.
- The photo-led platter stage now has an ambient light overlay and a clear text/options stack over the selected food photo.
- Craft photo tiles and Explore category cards have restrained perspective lift and layered shadows.
- Touch/coarse-pointer mode disables hover tilt; reduced-motion mode removes transitions and the moving Cart animation.
- The existing dark heat-study card already uses CSS perspective and the existing GSAP/Lenis choreography remains unchanged. No new WebGL dependency was added.

## Regression validation

- Source assertions: 86/86 pass after updating checks for the requested desktop/mobile Sign In difference and Cart perimeter motion.
- JSX/JavaScript syntax and full CSS parsing are recorded in the final validation report.
- The production Vite build and local browser screenshot need to be reported separately if the current environment lacks Vite dependencies or browser-rendering support.

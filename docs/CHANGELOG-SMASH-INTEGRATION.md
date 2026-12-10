> Historical note: this changelog records the earlier implementation. As of 4 December 2026, the former procedural Three.js cartoon platter has been removed and the live builder is photo-led, using the selected Menu item image.

# Changelog — SMASH reference integration

## Heat / patty experience

- `src/components/KababHeatExperience.jsx` is placed after the existing Three.js platter builder and before the craft-story section.
- The temperature display starts at 158°C when the section enters view and eases to 230°C over 3.6 seconds. The HUD, heat index, surface temperature, heat progress and metric counters animate together.
- The grill art is now a layered SVG/CSS perspective scene: extruded flat-top body, grates, patty sidewall and seared top, contact shadow, rising heat, smoke, fire and sparks. CSS perspective and depth transform follow the source visual language while keeping the scene lightweight; it is not represented as a photorealistic WebGL model.
- Reference copy and values are shown: the 230°C grill temperature, 8-second smash time, fresh-ground 80/20 beef profile, 118G patty weight, 8S smash contact, 226° sear temperature and one-patty statement.
- A visible note states that these are figures and claims copied from the supplied design reference, not verified Qureshi Kabab recipes or kitchen specifications.
- The animation respects `prefers-reduced-motion` and throttles state updates to roughly 30fps rather than forcing React renders on every animation frame.

## Video placement correction

- The floating smoke clip was removed from the hero, where it competed with the main film and headline in the supplied screenshot.
- The clip now sits inside the dedicated `04 / THE SEAR` area as a secondary visual beside the main supplied grill clip. On small screens it stacks beneath the main video instead of overlapping it.
- Both clips keep their original 16:9 aspect ratio and visibility-aware playback.

## Existing feature integration

- Signature Kabab product-card **Order** buttons call the existing `onAdd` callback and use the current cart / WhatsApp order enquiry flow.
- A rotating Qureshi fire roundel and the **Our signature menu** internal link remain above the homepage best-seller cards.
- Existing routes, reservation form, menu filters, cart persistence, WhatsApp handoff and Three.js platter configurator remain unchanged in purpose.

## Source-reference constraints

- The supplied `smash.zip` contains `index.html`, `style.css`, `script.js`, `README.txt`, and an empty `assets/` directory. It has no external 3D model, video, or food-photo files. Its temperature, timer and stats are JavaScript counters; its burger illustration is inline SVG with CSS movement/depth. The implementation therefore adapts that specific lightweight visual method rather than claiming to reuse a missing model.
- The user-specified 3D effect is recreated as layered perspective SVG/CSS, not a new WebGL model. The existing WebGL Three.js platter builder remains separate.
- The live `https://www.kiaancafe.com/` page could not be accessed during this revision (web/proxy returned an inaccessible-site error). The Order action, rotating roundel and signature-menu action in the current project are brand adaptations, not a verified pixel-perfect reproduction of the site.

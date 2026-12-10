# Platter Builder — Photo-led preview correction (4 December 2026)

## User issue
The previous builder rendered a stylised procedural plate, skewers and meat pieces over a food photograph. The illustrative geometry conflicted with the restaurant's real menu photography and looked cartoon-like.

## Changes
- Removed the procedural Three.js platter scene and its cartoon/toon shader, plate, meat/skewer geometry, and particle assets from the live application.
- The builder now derives its choices from the same `menuItems` catalogue used by the Menu page.
- Selecting a kabab changes the main preview to that dish's `photo` URL or its `image` fallback.
- If a remote Qureshi social photo fails to load, the component falls back to the item's bundled menu image; if that is missing, it uses the bundled restaurant platter photo.
- Spice, bread and dip are shown as small option chips; they no longer create unrelated illustrated food objects.
- The selected dish name is shown beside the photograph, and the exact selection details remain in the cart payload.
- Added a subtle photo-arrival transition and reduced-motion handling.
- Removed the now-unused Three.js dependency and the unreferenced scene files to avoid shipping dead WebGL code.

## Design rationale
This is a photo-led configurator rather than a 3D model. The project does not contain a licensed, photo-real 3D food model or separated, transparent dish meshes that can faithfully represent each Qureshi menu item. A menu-linked photograph gives the customer an accurate visual reference and avoids implying a false 3D model or showing unrelated cartoon food.

## Validation
- Source assertions verify the selected option uses the existing menu catalogue and the same photo/image fields as menu cards.
- Source assertions verify no canvas, cartoon plate or WebGL configurator remains in the live Platter Builder.
- CSS parser and JSX syntax checks are run during final validation.
- A full Vite production build and browser-rendered selection test require dependencies and a working browser runtime; these are reported separately if the environment cannot run them.

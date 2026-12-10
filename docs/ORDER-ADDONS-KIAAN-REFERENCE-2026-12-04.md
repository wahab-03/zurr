# Cart summary and add-on UX — 4 December 2026

## Current header behaviour

The duplicate **Orders** navigation link beside Contact has been removed from the header. A separate **View** action is also removed. The desktop utility order is **Sign In → Cart → Order Online**. The Cart button and its count pill are the single header entry point to the order summary drawer; after a priced product is added, the same drawer opens immediately.

The full Cart page remains available from inside the drawer and in the footer. The local `/orders` history page is still available from the footer as **Orders & enquiries**; it is not placed beside Contact in the main navigation.

## Order summary drawer

- Displays selected products, restaurant images, details, listed prices and the estimated total.
- Supports item removal.
- Offers up to three relevant, price-known menu pairings from the existing Qureshi catalogue; adding a suggestion requires a customer click.
- Uses dialog semantics, focus management, Escape-to-close, a focus trap and body-scroll locking.
- Both the Cart header control and product Order actions open this same drawer.

## Optional add-ons

Add-on recommendations are selected by `ADDON_PAIRS` in `src/siteShared.jsx`. The mapping resolves only to items present in the 16-item Qureshi menu. Already-selected dishes and dishes without a verified listed price are not offered as one-click additions. No product is silently added.

Café Kiaan was inspected only as a UI/UX reference. Its Odoo-backed optional-product feature is not copied into Qureshi as a pretend API. Qureshi's current website is a Vite/React frontend without an Odoo product backend, so this is a curated frontend pairing layer, not a server-managed `optional_products` integration.

## WhatsApp handoff and authentication boundary

The floating message button and the Cart checkout action open WhatsApp to `+880 1733-488707`. The project keeps the current cart and prepared enquiry record in this browser; a WhatsApp enquiry is not a confirmed restaurant order. Sign In remains a local guest profile with no password/OTP authentication backend.

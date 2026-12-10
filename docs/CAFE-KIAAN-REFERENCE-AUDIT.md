# Café Kiaan reference site — page and component audit

**Reference:** https://kiaancafe.com/  
**Requested `www` host:** `https://www.kiaancafe.com/` resolved to a domain-parking result during inspection. The apex host above served the Café Kiaan storefront, so it was used for the audit.  
**Inspected:** 4 December 2026 (live apex storefront plus two archived source ZIPs).  
**Scope:** visual structure, styling, typography, cards, navigation, footer and responsive patterns. Video elements are excluded.

## Shared site frame

1. Green announcement strip: daily hours on the left; short tagline and social links on the right.
2. Sticky warm off-white navigation with bottom divider. The logo sits in a pale, rounded lower tab on the left. Navigation links are centered; the right-side order of utility actions is **Sign In → Orders → Cart (with count) → Order Online**. At narrower widths the main links are replaced by a menu button.
3. Four-column footer at wide widths, with logo/short description/social links, Quick Links, Help and Contact Us. It collapses to two columns at smaller widths.

## Page-by-page structure

### Home `/`

1. Shared announcement and navigation.
2. Wide image hero with left-aligned content, strong dark-to-transparent overlay, small uppercase eyebrow, large serif title, summary, primary and outlined pill CTAs, and short hours/location facts.
3. Best-seller section: centered decorative heading with star symbols and horizontal rules; product grid at 1/2/4 columns depending on width. Product tiles expose food images, small category/best-seller label, item name, price and Add to Cart action.
4. Explore-menu category tiles: rounded light cards, centered circular icons, and subtle lift/shadow hover.
5. About intro with restaurant interior image and copy.
6. Contact details and location map/directions.
7. Order call-to-action block with supporting illustration.
8. Shared footer.

### Menu `/menu`

1. Shared announcement and navigation.
2. Green title banner with small uppercase eyebrow, large serif heading and short supporting line.
3. Warm cream menu body; category-filter pills and rounded search field at the top.
4. Product-list area below the filters. The live capture returned an `All / Loading menu...` state, so the complete menu result grid could not be independently verified from this route. The homepage best-seller cards provide the observed product-card pattern.
5. Shared footer.

### About Us `/about`

1. Centered soft-surface introduction: uppercase eyebrow, large serif heading and short paragraph.
2. Large bordered story panel with rounded corners, image and text in two desktop columns; story copy ends with a pill CTA.
3. Sylhet Tea Gardens history: centered heading, numbered topic headings and long-form text blocks.
4. Green promotional panel with white copy and white CTA.
5. Shared footer.

### Contact `/contact`

1. Shared header.
2. Contact eyebrow and centered heading with introductory paragraph.
3. Find Café Kiaan block with restaurant address, telephone, email, hours and order-help note.
4. Embedded OpenStreetMap and Get Directions action.
5. Shared footer.

### Cart `/cart`

1. Shared header.
2. Small `YOUR ORDER` eyebrow and Shopping Cart title.
3. Centered empty-state copy and pill Explore Menu action when no items are present.
4. Shared footer.

### Help / FAQ `/help`

1. Shared header.
2. Green help banner and Frequently Asked Questions heading.
3. White, thin-bordered, rounded question-and-answer cards.
4. Shared footer.

### Privacy Policy `/privacy-policy`

1. Shared header.
2. Warm cream body.
3. Centered white legal panel with thin border, rounded corners and generous padding.
4. Small legal eyebrow, serif title, update date and numbered sections with bold headings and spaced paragraphs.
5. Shared footer.

### Terms & Conditions `/terms`

Uses the same structure and visual styling as Privacy Policy: cream page background, centered white rounded legal panel, title and update date, numbered terms sections and shared footer.

## Source-derived visual tokens

- Body font: Poppins; headings: Playfair Display.
- Main green: `#3F6B4E`; deep green: `#2F5139`; soft green: `#E4EFE8`.
- Page cream: `#FFF6F3`; warm surface: `#FFF9F6`; card surface: `#FBF6F2`.
- Main text: `#231717`; sample card border: `#E9D7D2`; header divider: `#EDE2DC`.
- Standard card radius: 16px; larger story panels: 24px; primary buttons and filters: pill radius.
- Default card shadow observed in utility CSS: `0 2px 8px rgba(90,50,35,.05)`; branded hover shadow: `0 12px 35px rgba(63,107,78,.18)`.
- Main container: up to 1600px with responsive side padding `clamp(1rem, 3vw, 3rem)`.
- Product grid: 1/2/4 columns in the observed homepage classes; category grid: 2/3/5 columns; footer: 1/2/4 columns.

## Evidence and limits

The HTML structure and generated CSS were inspected from the live apex host. Exact token values above are drawn from its CSS utilities and inline classes. The `www` host was not usable during this capture. The Menu route rendered a loading placeholder when inspected, so its complete data-loaded product grid was not observed. Screenshot image URLs were returned by the scraping service, but their remote binary assets could not be loaded into the local inspection runtime; exact layout details were therefore taken from the source DOM/classes and source stylesheet. Mobile breakpoints described here reflect explicit responsive classes/media rules, not a claim of a fully user-tested mobile browser session.


## 6 December 2026 live Sign In and footer check

The current apex homepage `https://kiaancafe.com/` was opened in a browser again on 6 December 2026. Its Sign In is an unfilled rounded text control with a 16px semibold label; the live DOM uses a rounded-full utility, horizontal/vertical padding and a muted text tone with a hover colour. The footer still presents brand/about content, Quick Links, Help and Contact Us in four desktop columns, with tracked bold headings and evenly spaced links. These live details were used for the new Qureshi desktop account control and footer rhythm; Qureshi's own brand palette and contact content were retained.

## Qureshi implementation page mapping

The implementation keeps the same independent-page model rather than placing every destination into one scrolling page:

- `/` → `src/pages/HomePage.jsx` + `index.html`
- `/menu` → `src/pages/MenuPage.jsx` + `menu/index.html`
- `/about` → `src/pages/AboutPage.jsx` + `about/index.html`
- `/contact` → `src/pages/ContactPage.jsx` + `contact/index.html`
- `/cart` → `src/pages/CartPage.jsx` + `cart/index.html`
- `/orders` → `src/pages/OrdersPage.jsx` + `orders/index.html` (local enquiry history; added 4 December 2026)
- `/help` → `src/pages/HelpPage.jsx` + `help/index.html`
- `/privacy-policy` → `src/pages/PrivacyPolicyPage.jsx / src/pages/TermsPage.jsx` + `privacy-policy/index.html`
- `/terms` → `src/pages/PrivacyPolicyPage.jsx / src/pages/TermsPage.jsx` + `terms/index.html`

The shared site frame is in `src/siteShared.jsx`; routing and shared cart/reservation state are in `src/App.jsx`. The Vite build configuration includes a separate HTML input for each destination and the deployment redirects preserve the clean URLs.


## 4 December 2026 live navigation reference — reference only

The archived live reference captured the utility order as **Sign In → Orders → Cart → Order Online** and showed a subtle moving border-light strip around the Orders link. This section documents the reference project only; the Café Kiaan source archive was not modified.

**Current Qureshi implementation (6 December revision):** the redundant Sign In button beside Contact is replaced by a Kiaan-style text-only Sign In control: 16px semibold, rounded pill hit-area, muted text and a short green underline on hover. The separate Sign In option in the mobile navigation remains; the desktop control is hidden when the compact mobile menu takes over. The Cart remains the single order-summary entry point and retains the Kiaan-inspired moving `offset-path` perimeter light recoloured ember-red.

The footer now follows the live Kiaan reference hierarchy: four desktop columns, tracked 16px bold section headings, 16px body links, roughly 10px vertical link rhythm, 32px top/bottom content padding, and a full-width bottom band. The Qureshi footer keeps Qureshi's own wordmark, location, phone, social destinations and cream/forest-green palette; only the typography, spacing and hierarchy are referenced.

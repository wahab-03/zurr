import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MENU_CATEGORIES, categories, menuItems, kebabOptions } from '../src/menuData.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let passed = 0;
const exists = (rel) => fs.existsSync(path.join(root, rel));
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const check = (name, condition) => {
  if (!condition) {
    console.error(`FAIL ${name}`);
    process.exitCode = 1;
    return;
  }
  passed += 1;
  console.log(`PASS ${name}`);
};

const shared = read('src/siteShared.jsx');
const app = read('src/App.jsx');
const cartPage = read('src/pages/CartPage.jsx');
const orderPage = read('src/pages/OrdersPage.jsx');
const terms = read('src/pages/TermsPage.jsx');
const heat = read('src/components/KababHeatExperience.jsx');
const sear = read('src/components/KababSearSection.jsx');
const styles = read('src/styles.css');
const menuPage = read('src/pages/MenuPage.jsx');
const aboutPage = read('src/pages/AboutPage.jsx');
const contactPage = read('src/pages/ContactPage.jsx');
const readme = read('README.md');
const packageJson = JSON.parse(read('package.json'));
const vercelConfig = JSON.parse(read('vercel.json'));

check('ZURR menu has 43 uniquely identified catalogue entries', menuItems.length === 43 && new Set(menuItems.map((item) => item.id)).size === menuItems.length);
check('ZURR menu has eight real categories plus All filter', MENU_CATEGORIES.length === 8 && categories.length === 9 && categories[0] === 'All');
check('Every menu entry belongs to a declared category', menuItems.every((item) => MENU_CATEGORIES.some((category) => category.name === item.category)));
check('Every menu entry has one defined price variant, including Ask for price entries', menuItems.every((item) => Array.isArray(item.variants) && item.variants.length >= 1 && item.variants[0].price === item.price));
check('Unknown menu prices are represented as null, not invented numeric values', menuItems.filter((item) => item.price === null).length > 0 && menuItems.every((item) => item.price === null || (Number.isFinite(item.price) && item.price > 0)));
check('Publicly reported priced ZURR dishes are present with published prices', [
  ['chicken-adana',445],['tandoori-wings',375],['peshwari-makhan',375],['brain-masala',655],
  ['chicken-hyderabadi-biriyani',625],['beef-pide',385],['chicken-keema-naan',165],
  ['turkish-naan',85],['garlic-naan',85],['tulumba',285],
].every(([id, price]) => menuItems.some((item) => item.id === id && item.price === price)));
check('All five published Iftar/Suhoor platter prices are present', [
  ['iftar-platter-01',1045],['iftar-platter-02',1145],['iftar-platter-03',1245],['suhoor-platter-01',985],['suhoor-platter-02',1085],
].every(([id, price]) => menuItems.some((item) => item.id === id && item.price === price)));
check('Home selector uses four distinct non-favourite ZURR kebabs', kebabOptions.map((item) => item.id).join(',') === 'beef-beyti-kebab,malai-reshmi,shrimp-kebab,afghani-tikka' && kebabOptions.every((item) => menuItems.some((menuItem) => menuItem.id === item.id)));
const homeFavouriteIds = ['chicken-adana','tandoori-wings','peshwari-makhan','beef-pide'];
check('Home selector has no dish overlap with ZURR Favourites', kebabOptions.length === 4 && kebabOptions.every((item) => !homeFavouriteIds.includes(item.id)));
check('Home selector has four unique representative food image URLs', new Set(kebabOptions.map((item) => item.photo)).size === 4 && kebabOptions.every((item) => item.photo && item.photoSourceUrl));
check('Home selector uses catalogue kebab dishes with unverified prices shown honestly', kebabOptions.every((item) => item.category === 'Kebabs & Grills' && item.price === null));
check('Beef Pide, Chicken Adana and Tandoori Wings use local image assets', ['beef-pide','chicken-adana','tandoori-wings'].every((id) => { const item = menuItems.find((entry) => entry.id === id); return item && item.photo.startsWith('/images/') && exists(`public${item.photo}`); }));
check('Brand component displays ZURR and Zur Restaurant', /<strong>ZURR<\/strong><small>Zur Restaurant<\/small>/.test(shared));
check('Restaurant phone is the public ZURR number', /8801894648939/.test(shared) && /\+880 1894-648939/.test(shared));
check('Restaurant address points to Sheltech Astra, Shantinagar, Dhaka 1217', /Sheltech Astra, House 158, Shantinagar Road, Dhaka 1217/.test(shared));
check('Facebook and Google Search use the user-provided ZURR URLs', /https:\/\/www\.facebook\.com\/p\/ZURR-61581395505459\//.test(shared) && /https:\/\/www\.google\.com\/search\?q=zur\+restaurant/.test(shared));
check('WhatsApp contact uses the ZURR contact number', /wa\.me\/8801894648939/.test(shared));
check('Order enquiry messages are branded for ZURR', /Hello ZURR/.test(app) && /ZURR-/.test(app));
check('Cart and order history display unknown prices as Ask for price', /priceLabel\(item\.price\)/.test(cartPage) && /priceLabel\(item\.price\)/.test(orderPage));
check('Cart total safely excludes unpriced dishes and calls this out', /Number\(item\.price\) \|\| 0/.test(cartPage) && /hasUnpricedItems/.test(cartPage) && /excluded from this subtotal/.test(cartPage));
check('WhatsApp order includes price-to-confirm status for unpriced dishes', /Price to confirm/.test(app) && /hasUnpricedItems/.test(app));
check('All current categories appear as Home category tiles', ['Kebabs & Grills','Starters & Sides','Curries & Mains','Platters'].every((label) => shared.includes(label)));
check('Menu count and search placeholder are driven by actual menu data', /All \$\{menuItems\.length\}/.test(shared) && /Search \$\{menuItems\.length\} menu items/.test(shared));
check('Menu page discloses that the public catalogue may not be exhaustive', /not represent the complete or current restaurant menu/.test(shared) && /publicly listed/.test(menuPage));
check('Menu photography is accurately disclosed as illustrative', /illustrative references/.test(shared) && /representative food photograph/.test(shared));
check('About page is branded for ZURR and Shantinagar', /ABOUT ZURR/.test(aboutPage) && /Shantinagar/.test(aboutPage));
check('Contact page uses central ZURR address and phone data', /ADDRESS/.test(contactPage) && /PHONE_DISPLAY/.test(contactPage));
check('Google Search is available from the shared site navigation/footer links', /GOOGLE_SEARCH_URL/.test(shared) && /Search ZURR on Google/.test(shared));
check('Previous user-supplied hero video remains at the same full-width Hero position', /hero-film--single-video/.test(shared) && /<source src="\/media\/qureshi-kabab-film\.mp4"/.test(shared) && exists('public/media/qureshi-kabab-film.mp4'));
check('Hero remains a single video element with no second layered video', (shared.slice(shared.indexOf('export function HeroStory'), shared.indexOf('export function SectionHeading')).match(/<video/g) || []).length === 1);
check('Existing Home process and fourth grill-study sections remain', /THE ZURR PROCESS \/ 01—03/.test(shared) && /ZURR GRILL STUDY \/ 04/.test(sear) && exists('public/media/kabab-sear-grill.mp4'));
check('Burger-specific recipe claims are removed from the ZURR heat experience', !/fresh-ground patty|80\/20 chuck|SMASH reference ZIP|Qureshi Kabab recipe/i.test(heat) && /not a published ZURR recipe specification/.test(heat));
check('All route entry HTML titles are branded for ZURR', ['index.html','menu/index.html','about/index.html','about-us/index.html','contact/index.html','cart/index.html','orders/index.html','help/index.html','faq/index.html','privacy-policy/index.html','terms/index.html','terms-and-conditions/index.html'].every((rel) => !/Qureshi Kabab/.test(read(rel)) && /ZURR|Zur Restaurant/.test(read(rel))));
check('Project instructions document the public-data limits, install, check and build commands', /not confirmed to be ZURR's complete or current official menu/.test(readme) && /npm run build/.test(readme) && /npm run check/.test(readme));
check('Data source notes contain menu, location and contact source URLs', exists('docs/ZURR-RESTAURANT-DATA-SOURCES.md') && /restaurantguru\.com\/ZURR-Dhaka/.test(read('docs/ZURR-RESTAURANT-DATA-SOURCES.md')) && /youtube\.com\/watch\?v=/.test(read('docs/ZURR-RESTAURANT-DATA-SOURCES.md')));
check('Page style rules remain present without structural stylesheet replacement', styles.includes('.site-header') && styles.includes('.menu-card') && styles.includes('.site-footer'));
check('No deleted QK backup menu data file remains', !exists('src/menuData.qk-backup.js'));


check('Vite scripts invoke the CLI through Node instead of the permission-sensitive .bin shim',
  packageJson.scripts.dev.startsWith('node ./node_modules/vite/bin/vite.js') &&
  packageJson.scripts.build === 'node ./node_modules/vite/bin/vite.js build' &&
  packageJson.scripts.preview.startsWith('node ./node_modules/vite/bin/vite.js'));
check('Vercel installs development dependencies and runs project checks before the production build',
  vercelConfig.installCommand.startsWith('rm -rf node_modules && npm install') && vercelConfig.installCommand.includes('--include=dev') &&
  vercelConfig.buildCommand === 'npm run vercel-build' &&
  packageJson.scripts['vercel-build'] === 'npm run check && npm run build' &&
  vercelConfig.outputDirectory === 'dist');
check('Node.js runtime is pinned to the stable Vercel-supported 22.x line', packageJson.engines?.node === '22.x');
check('Git ignores generated dependencies/build output and Vercel local metadata',
  /node_modules\//.test(read('.gitignore')) && /dist\//.test(read('.gitignore')) && /\.vercel\//.test(read('.gitignore')));

console.log(`\n${passed} ZURR project checks passed.`);
if (process.exitCode) process.exit(process.exitCode);

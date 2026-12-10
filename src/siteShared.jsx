import React, { useEffect, useRef, useState } from 'react';
import { MENU_CATEGORIES, LEGACY_CATEGORY_MAP, menuItems, categories, kebabOptions } from './menuData.js';
import {
  ArrowRight, ArrowUpRight, CalendarDays, Check, ChefHat, Clock3, Flame,
  Instagram, MapPin, Menu as MenuIcon, Minus, Phone, Plus, ShoppingBag,
  Star, Utensils, X, Facebook, Search, Mail, ChevronDown, Leaf, Truck, ClipboardList, UserRound, Eye, MessageCircle,
} from 'lucide-react';

const PHONE = '8801894648939';
const PHONE_DISPLAY = '+880 1894-648939';
const ADDRESS = 'Flat 3F (2nd Floor), Sheltech Astra, House 158, Shantinagar Road, Dhaka 1217';
const MAP_URL = 'https://www.google.com/maps/dir/?api=1&destination=Flat+3F%2C+2nd+Floor%2C+Sheltech+Astra%2C+House+158%2C+Shantinagar+Road%2C+Dhaka+1217';
const FACEBOOK_URL = 'https://www.facebook.com/p/ZURR-61581395505459/';
const INSTAGRAM_URL = 'https://www.instagram.com/zurrbangladesh/';
const GOOGLE_MAPS_URL = MAP_URL;
const GOOGLE_SEARCH_URL = 'https://www.google.com/search?q=zur+restaurant';
const WHATSAPP_URL = 'https://wa.me/8801894648939';

const faqs = [
  { q: 'How do I place an order?', a: 'Open the menu, choose your dishes and add them to your cart. Review your selection on the Cart page and continue to WhatsApp to send the request to the restaurant.' },
  { q: 'Where can I see my previous order enquiries?', a: 'Open the Orders & enquiries page to see requests prepared in this browser. These are local enquiry records, not confirmed restaurant orders. The restaurant confirms availability and acceptance directly.' },
  { q: 'Does Sign In create a secure online account?', a: 'Not yet. The current Sign In option saves your name and mobile number only on this device to make future order enquiries quicker. It is not password- or OTP-verified account authentication.' },
  { q: 'Is my order confirmed as soon as I send it?', a: 'No. The website prepares an order enquiry and opens WhatsApp. Your order is confirmed only after the restaurant replies and confirms availability and the final details.' },
  { q: 'How does the Home page dish selector work?', a: 'Choose from four additional ZURR kebabs that are different from the featured favourites above. The dish photograph updates with your selection; items without a published price are marked Ask for price.' },
  { q: 'Are menu prices guaranteed?', a: 'Published prices are shown where they could be verified. Items without a published price are marked Ask for price; ZURR should confirm availability and the final bill before accepting an order.' },
  { q: 'Are the displayed prices guaranteed?', a: 'No. Menu information is a snapshot and can change. The restaurant must confirm current availability and final prices before an order is accepted.' },
  { q: 'How do I request a table?', a: 'Use Request a table on the Home or Contact page. The form opens a WhatsApp message with your preferred date, time and guest count. The restaurant will confirm the reservation directly.' },
];

export function money(value) {
  return `৳${Number(value || 0).toLocaleString('en-US')}`;
}

export function priceLabel(value) {
  return value === null || value === undefined || value === '' ? 'Ask for price' : money(value);
}

export function whatsappLink(message) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

export function currentPath() {
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

export function InternalLink({ to, navigate: _navigate, children, className = '', onClick, ...props }) {
  // Keep real href navigation so each path opens its own page URL/document.
  // This also makes refresh, browser history and direct links work naturally.
  return (
    <a href={to} className={className} onClick={onClick} {...props}>
      {children}
    </a>
  );
}

export function Brand({ navigate }) {
  return (
    <InternalLink to="/" navigate={navigate} className="brand" aria-label="ZURR — Zur Restaurant home">
      <span className="brand-mark"><Flame size={25} strokeWidth={1.8} /></span>
      <span className="brand-words"><strong>ZURR</strong><small>Zur Restaurant</small></span>
    </InternalLink>
  );
}

export function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <div className="site-container announcement-inner">
        <span className="announcement-location"><MapPin size={14} /> {ADDRESS}</span>
        <div className="announcement-right">
          <span className="announcement-tagline">Turkish · Pakistani · Middle Eastern flavours</span>
          <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label="ZURR on Facebook"><Facebook size={15} /></a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="ZURR on Instagram"><Instagram size={15} /></a>
          <a href={GOOGLE_SEARCH_URL} target="_blank" rel="noreferrer" aria-label="Search ZURR on Google"><Search size={15} /></a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Contact ZURR on WhatsApp"><MessageCircle size={15} /></a>
        </div>
      </div>
    </div>
  );
}

export function Header({ cartCount, navigate, activePath, onSignIn, onViewCart, customerName = '' }) {
  const [open, setOpen] = useState(false);
  const links = [
    ['Home', '/'],
    ['Menu', '/menu'],
    ['About Us', '/about'],
    ['Contact', '/contact'],
  ];
  const accountLabel = customerName ? 'My details' : 'Sign In';
  return (
    <>
      <AnnouncementBar />
      <header className="site-header">
        <div className="site-container header-inner">
          <Brand navigate={navigate} />
          <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
            {links.map(([label, href]) => (
              <InternalLink
                key={href}
                to={href}
                navigate={navigate}
                className={`nav-link ${activePath === href || (href === '/about' && activePath === '/about-us') ? 'active' : ''}`}
                aria-current={activePath === href ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >{label}</InternalLink>
            ))}
            <button type="button" className="nav-mobile-account nav-mobile-signin" onClick={() => { setOpen(false); onSignIn?.(); }}><UserRound size={15} /> {accountLabel}</button>
            <InternalLink to="/help" navigate={navigate} className="nav-mobile-help" onClick={() => setOpen(false)}>Help / FAQ</InternalLink>
          </nav>
          <div className="header-actions">
            <button type="button" className="header-signin signin-link" onClick={onSignIn} aria-label={accountLabel}>
              <span className="nav-link-underline">{accountLabel}</span>
            </button>
            <button type="button" className={`cart-button ${cartCount > 0 ? 'has-items' : ''}`} onClick={onViewCart} aria-label={`Open cart, ${cartCount} items`} aria-haspopup="dialog">
              <ShoppingBag size={17} /><span className="cart-button-label">Cart</span><span className="cart-count">{cartCount}</span>
            </button>
            <InternalLink to="/menu" navigate={navigate} className="button button-primary header-order">Order Online <ArrowRight size={15} /></InternalLink>
          </div>
          <button className="mobile-menu" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>
            {open ? <X /> : <MenuIcon />}
          </button>
        </div>
      </header>
    </>
  );
}

const ADDON_PAIRS = {
  Kebab: ['tandoori-wings', 'chicken-keema-naan', 'garlic-naan'],
  Starter: ['chicken-adana', 'garlic-naan', 'tulumba'],
  Side: ['chicken-adana', 'tandoori-wings'],
  Main: ['garlic-naan', 'turkish-naan', 'chicken-adana'],
  Rice: ['tandoori-wings', 'garlic-naan'],
  Bread: ['chicken-adana', 'tandoori-wings'],
  Platter: ['chicken-adana', 'tulumba'],
  Dessert: [],
  Drink: [],
  Dip: ['chicken-adana'],
};
function getCartAddOns(items = []) {
  const inCart = new Set(items.map((item) => item.id).filter(Boolean));
  const ids = [...new Set(items.flatMap((item) => ADDON_PAIRS[item.type] || []))];
  return ids.map((id) => menuItems.find((item) => item.id === id)).filter((item) => item && Number(item.price) > 0 && !inCart.has(item.id)).slice(0, 3);
}

function CartDrawerThumb({ image, label }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [image]);
  return image && !failed
    ? <img src={image} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
    : <Flame size={17} aria-label={label || 'ZURR'} />;
}

export function CartDrawer({ open, items = [], onClose, onRemove, onAdd, navigate }) {
  const drawerRef = useRef(null);
  const suggestions = getCartAddOns(items);
  const total = items.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  const hasUnpricedItems = items.some((item) => item.price == null || item.price === '');
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    const focusFrame = requestAnimationFrame(() => {
      const firstAction = drawerRef.current?.querySelector('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled])');
      (firstAction || drawerRef.current)?.focus();
    });
    const closeOnKey = (event) => {
      if (event.key === 'Escape') { onClose?.(); return; }
      if (event.key !== 'Tab' || !drawerRef.current) return;
      const focusable = [...drawerRef.current.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) { event.preventDefault(); drawerRef.current.focus(); return; }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', closeOnKey);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnKey);
      if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="cart-drawer-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose?.(); }}>
      <aside ref={drawerRef} tabIndex="-1" className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title" aria-describedby="cart-drawer-description">
        <div className="cart-drawer-header">
          <div><span className="eyebrow">YOUR ZURR SELECTION</span><h2 id="cart-drawer-title">Your order <small>{items.length}</small></h2><p id="cart-drawer-description" className="cart-drawer-subtitle">Review your selected dishes before sending your request.</p></div>
          <button type="button" className="cart-drawer-close" onClick={onClose} aria-label="Close order summary"><X size={19} /></button>
        </div>
        {items.length ? (
          <>
            <div className="cart-drawer-items">
              {items.map((item, index) => (
                <article className="cart-drawer-item" key={item.key || `${item.id}-${index}`}>
                  <div className="cart-drawer-thumb">
                    <CartDrawerThumb image={item.image || item.photo} label={item.name} />
                  </div>
                  <div className="cart-drawer-item-copy"><strong>{item.name}</strong><small>{item.detail || 'Standard selection'}{item.isAddon ? ' · ADD-ON' : ''}</small></div>
                  <b>{priceLabel(item.price)}</b>
                  <button type="button" className="cart-drawer-remove" onClick={() => onRemove?.(item.key)} aria-label={`Remove ${item.name}`}><X size={14} /></button>
                </article>
              ))}
            </div>
            {suggestions.length > 0 && (
              <section className="cart-addons" aria-label="Suggested add-ons">
                <div className="cart-addons-heading"><span className="eyebrow">COMPLETE THE TABLE</span><h3>Goes well with your order</h3><p>Optional pairings from the ZURR menu.</p></div>
                <div className="cart-addon-list">
                  {suggestions.map((item) => (
                    <article className="cart-addon-card" key={item.id}>
                      <div className="cart-addon-thumb"><CartDrawerThumb image={item.photo} label={item.name} /></div>
                      <div className="cart-addon-copy"><strong>{item.name}</strong><small>{priceLabel(item.price)}</small></div>
                      <button type="button" onClick={() => onAdd?.({ id: item.id, type: item.type, name: item.name, detail: item.pieces, price: item.price, image: item.photo || null, photo: item.photo || null, key: `${item.id}-${Date.now()}`, isAddon: true })} aria-label={`Add ${item.name} to your order`}><Plus size={15} /><span>Add</span></button>
                    </article>
                  ))}
                </div>
              </section>
            )}
            <div className="cart-drawer-footer">
              <div className="cart-drawer-total"><span>{hasUnpricedItems ? (total > 0 ? 'Priced-items subtotal' : 'Total to confirm') : 'Estimated total'}</span><strong>{hasUnpricedItems && total === 0 ? 'To be confirmed' : money(total)}</strong></div>
              <p>{hasUnpricedItems ? 'Some selected dishes need price confirmation and are not included in this subtotal. ZURR will confirm the final amount.' : 'Optional pairings can be skipped. Final availability and prices are confirmed by the restaurant.'}</p>
              <InternalLink to="/cart" navigate={navigate} className="button button-primary full-width" onClick={onClose}>View full cart <ArrowRight size={15} /></InternalLink>
            </div>
          </>
        ) : (
          <div className="cart-drawer-empty"><span><ShoppingBag size={29} /></span><h3>Your table is waiting.</h3><p>Add a favourite from the menu and it will appear here.</p><InternalLink to="/menu" navigate={navigate} className="button button-primary" onClick={onClose}>Explore the menu <ArrowRight size={15} /></InternalLink></div>
        )}
      </aside>
    </div>
  );
}

export function HeroStory() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const setPlayback = (shouldPlay) => {
      if (shouldPlay) video.play().catch(() => {});
      else video.pause();
    };

    const playWhenVisible = () => {
      const rect = video.getBoundingClientRect();
      setPlayback(!document.hidden && rect.bottom > 0 && rect.top < window.innerHeight);
    };

    const observer = new IntersectionObserver(([entry]) => {
      setPlayback(entry.isIntersecting && !document.hidden);
    }, { threshold: 0.12 });

    observer.observe(video);
    document.addEventListener('visibilitychange', playWhenVisible);
    setPlayback(true);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', playWhenVisible);
      video.pause();
      video.removeAttribute('src');
      video.querySelectorAll('source').forEach((source) => source.remove());
      video.load();
    };
  }, []);

  return (
    <section className="hero-film hero-film--single-video" aria-label="ZURR video">
      <video
        ref={videoRef}
        className="hero-film-single-player"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="ZURR video supplied by the restaurant"
      >
        <source src="/media/qureshi-kabab-film.mp4" type="video/mp4" />
      </video>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description, side }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {side && <div className="section-heading-side">{side}</div>}
    </div>
  );
}

export function DishArt({ image, alt = 'ZURR menu photograph', itemName = '', category = '' }) {
  const [imageFailed, setImageFailed] = useState(false);
  useEffect(() => setImageFailed(false), [image]);
  if (image && !imageFailed) {
    return <img className="dish-photo" src={image} alt={alt} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setImageFailed(true)} />;
  }
  return (
    <div className="dish-photo-placeholder" role="img" aria-label={`${itemName || 'Dish'} — restaurant photo not currently available`}>
      <span className="dish-placeholder-mark"><Flame size={24} strokeWidth={1.5} /></span>
      <span className="dish-placeholder-category">{category || 'FROM THE ZURR MENU'}</span>
      <strong>{itemName || 'ZURR'}</strong>
      <small>Restaurant photo coming soon</small>
    </div>
  );
}

export function ProductCard({ item, index = 0, onAdd, badgeLabel }) {
  const [variantIndex, setVariantIndex] = useState(0);
  useEffect(() => setVariantIndex(0), [item.id]);
  const variants = Array.isArray(item.variants) && item.variants.length ? item.variants : [{ label: 'Regular', price: item.price }];
  const selected = variants[Math.min(variantIndex, variants.length - 1)];
  const addSelected = () => onAdd({
    id: item.id,
    type: item.type,
    name: item.name,
    detail: selected.label || item.portion || 'Regular serving',
    price: selected.price == null ? null : Number(selected.price),
    image: item.photo || null,
    photo: item.photo || null,
    key: `${item.id}-${variantIndex}-${Date.now()}`,
  });
  return (
    <article className="menu-card">
      <div className="menu-card-art">
        <DishArt image={item.photo} itemName={item.name} category={item.category} alt={`${item.name} — representative food photograph`} />
        <span className="dish-type">{badgeLabel || item.badge || item.type}</span>
        {item.photo && item.photoSourceUrl && <a className="menu-photo-source" href={item.photoSourceUrl} target="_blank" rel="noreferrer" aria-label={`Photo source for ${item.name}`}>PHOTO SOURCE</a>}
      </div>
      <div className="menu-card-content">
        <div className="menu-card-top"><h3>{item.name}</h3><span>{item.portion && item.portion !== 'Ask for price' ? item.portion : ''}</span></div>
        {item.note ? <p>{item.note}</p> : item.portion && item.portion !== 'Ask for price' ? <p className="menu-card-portion">{item.portion}</p> : <p className="menu-card-portion">Ask the restaurant to confirm serving details.</p>}
        {variants.length > 1 && (
          <label className="menu-card-variant">
            <span>Choose option</span>
            <select value={variantIndex} onChange={(event) => setVariantIndex(Number(event.target.value))} aria-label={`Choose ${item.name} serving option`}>
              {variants.map((variant, optionIndex) => <option key={`${variant.label}-${optionIndex}`} value={optionIndex}>{variant.label} · {priceLabel(variant.price)}</option>)}
            </select>
          </label>
        )}
        <div className="menu-card-bottom">
          <strong>{priceLabel(selected.price)}</strong>
          <button className="order-card-button" onClick={addSelected} aria-label={`Add ${item.name}, ${selected.label}, to cart`}><span>Add</span><i><Plus size={15} /></i></button>
        </div>
      </div>
    </article>
  );
}

export function BestSellersSection({ onAdd, navigate }) {
  const featuredIds = ['chicken-adana', 'tandoori-wings', 'peshwari-makhan', 'beef-pide'];
  const picks = featuredIds.map((id) => menuItems.find((item) => item.id === id)).filter(Boolean);
  return (
    <section className="best-sellers-section section-pad">
      <div className="signature-heading-wrap">
        <div className="ornament-heading"><span /><b>✦</b><h2>ZURR Favourites</h2><b>✦</b><span /></div>
        <p className="centered-copy">A selection of dishes listed in public ZURR menu references.</p>
        <div className="signature-action-cluster">
          <div className="fire-roundel" aria-label="ZURR menu favourites">
            <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
              <defs><path id="qk-roundel-path" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" /></defs>
              <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" strokeOpacity=".28" />
              <text><textPath href="#qk-roundel-path">ZURR FAVOURITES · ZURR · </textPath></text>
            </svg>
            <span><Flame size={23} /></span>
          </div>
          <InternalLink to="/menu" navigate={navigate} className="qk-signature-link">Explore ZURR menu <ArrowUpRight size={14} /></InternalLink>
        </div>
      </div>
      <div className="menu-grid featured-grid">
        {picks.map((item, index) => <ProductCard key={item.id} item={item} index={index} onAdd={onAdd} badgeLabel="ZURR MENU" />)}
      </div>
      <div className="section-center-action"><InternalLink to="/menu" navigate={navigate} className="button button-primary">Browse the menu <ArrowRight size={15} /></InternalLink></div>
    </section>
  );
}

export function CategorySection({ navigate }) {
  const tiles = [
    { name: 'Kebabs & Grills', category: 'Kebabs & Grills', Icon: Flame },
    { name: 'Starters & Sides', category: 'Starters & Sides', Icon: Utensils },
    { name: 'Curries & Mains', category: 'Curries & Mains', Icon: ChefHat },
    { name: 'Platters', category: 'Platters', Icon: Leaf },
  ];
  return (
    <section className="categories-section section-pad">
      <div className="ornament-heading"><span /><b>✦</b><h2>Explore the Menu</h2><b>✦</b><span /></div>
      <p className="centered-copy">Browse grilled favourites, Turkish-style mains and sharing platters.</p>
      <div className="category-grid">
        {tiles.map(({ name, category, Icon }) => (
          <InternalLink key={category} to={`/menu?category=${encodeURIComponent(category)}`} navigate={navigate} className="category-card">
            <span className="category-icon"><Icon size={27} /></span>
            <strong>{name}</strong>
            <span className="category-arrow"><ArrowUpRight size={15} /></span>
          </InternalLink>
        ))}
      </div>
    </section>
  );
}

function PlatterDishPhoto({ item }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [item?.id, item?.photo]);
  if (!item?.photo || failed) {
    return (
      <div className="builder-photo-placeholder" aria-live="polite">
        <span>ZURR / CHARCOAL MENU</span>
        <strong>{item?.name || 'Choose a ZURR favourite'}</strong>
        <small>Restaurant photography preview</small>
      </div>
    );
  }
  return <img key={item.id} className="builder-dish-photo" src={item.photo} alt={`${item.name} — ZURR public food photograph`} loading="eager" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} />;
}

export function PlatterBuilder({ onAdd }) {
  const [selectedKababId, setSelectedKababId] = useState(kebabOptions[0]?.id || 'chicken-adana');
  const [added, setAdded] = useState(false);
  const kabab = kebabOptions.find((item) => item.id === selectedKababId) || kebabOptions[0];

  const updateKabab = (value) => {
    setSelectedKababId(value);
    setAdded(false);
  };

  const add = () => {
    onAdd({
      id: kabab.id,
      type: kabab.type || 'Kabab',
      name: kabab.name,
      detail: kabab.pieces || 'Selected from the Home page dish selector',
      price: kabab.price,
      image: kabab.photo || null,
      photo: kabab.photo || null,
      key: `builder-${kabab.id}-${Date.now()}`,
    });
    setAdded(true);
  };

  return (
    <section className="builder-section section-pad" id="builder">
      <SectionHeading
        eyebrow="MAKE IT YOURS"
        title={<>Choose your <em>ZURR favourite.</em></>}
        description="Choose from four other ZURR kebabs, separate from the featured favourites above. Each choice has its own photograph."
        side={<span className="builder-index">01 — 04 / YOUR TABLE</span>}
      />
      <div className="builder-card">
        <div className="builder-preview" aria-live="polite" aria-label={`Photo preview for ${kabab.name}`}>
          <PlatterDishPhoto key={kabab.id} item={kabab} />
          <div className="builder-preview-shade" aria-hidden="true" />
          <div className="builder-preview-topline">
            <span>ZURR / YOUR SELECTION</span>
            <span>FROM THE ZURR MENU</span>
          </div>
          <div className="builder-preview-title">
            <span>SELECTED DISH</span>
            <strong>{kabab.name}</strong>
            <small>{kabab.pieces || 'ZURR favourite'}</small>
          </div>
          <div className="builder-preview-price">
            <span>MENU PRICE</span>
            <strong>{priceLabel(kabab.price)}</strong>
          </div>
        </div>
        <div className="builder-controls">
          <div className="control-title"><ChefHat size={19} /><span>CHOOSE YOUR DISH</span></div>
          <p className="builder-control-intro">Select a dish to preview its photograph and published price.</p>
          <label htmlFor="builder-kabab-select">Explore a different ZURR dish
            <select id="builder-kabab-select" value={selectedKababId} onChange={(event) => updateKabab(event.target.value)}>
              {kebabOptions.map((item) => <option key={item.id} value={item.id}>{item.name} · {priceLabel(item.price)}</option>)}
            </select>
          </label>
          <div className="builder-selected-summary" aria-live="polite">
            <span>YOUR SELECTION</span>
            <strong>{kabab.name}</strong>
            <small>{kabab.pieces || 'Selected from the ZURR menu'}</small>
          </div>
          <div className="builder-total"><span>Published menu price</span><strong>{priceLabel(kabab.price)}</strong></div>
          <p className="fine-print">Availability and final price are confirmed by the restaurant when you send your order enquiry.</p>
          <button className="button button-primary full-width" onClick={add}>{added ? <><Check size={16} /> Added to cart</> : <>Add selected dish to cart <Plus size={16} /></>}</button>
        </div>
      </div>
    </section>
  );
}

export function MenuSection({ onAdd }) {
  const initialCategory = new URLSearchParams(window.location.search).get('category') || 'All';
  const [category, setCategory] = useState(categories.includes(initialCategory) ? initialCategory : 'All');
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();
  const matchingCategories = category === 'All'
    ? null
    : (LEGACY_CATEGORY_MAP[category] || [category]);
  const filtered = menuItems.filter((item) => {
    const categoryMatch = !matchingCategories || matchingCategories.includes(item.category) || item.type === category;
    const searchText = `${item.number} ${item.name} ${item.category} ${item.portion} ${(item.variants || []).map((variant) => variant.label).join(' ')}`.toLowerCase();
    return categoryMatch && (!search || searchText.includes(search));
  });
  const groups = MENU_CATEGORIES.map((group) => ({
    ...group,
    items: filtered.filter((item) => item.category === group.name),
  })).filter((group) => group.items.length > 0);
  return (
    <section className="menu-section section-pad">
      <div className="menu-tools">
        <div className="filter-list" aria-label="Filter menu by category">
          {categories.map((item) => <button key={item} className={`filter-pill ${category === item ? 'active' : ''}`} onClick={() => setCategory(item)}>{item === 'All' ? `All ${menuItems.length}` : (MENU_CATEGORIES.find((group) => group.name === item)?.label || item)}</button>)}
        </div>
        <label className="menu-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${menuItems.length} menu items`} aria-label="Search the menu" /></label>
      </div>
      <div className="menu-catalogue-summary"><span>THE ZURR MENU</span><strong>{filtered.length} {filtered.length === 1 ? 'dish' : 'dishes'}</strong><small>Choose a dish to see its published price and add it to your cart.</small></div>
      <div className="menu-category-groups">
        {groups.map((group) => (
          <section className="menu-category-group" key={group.name} aria-labelledby={`menu-group-${group.name.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`}>
            <div className="menu-category-heading">
              <div><span className="eyebrow">{group.label}</span><h2 id={`menu-group-${group.name.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`}>{group.name}</h2></div>
              <span>{String(group.items.length).padStart(2, '0')} ITEMS</span>
            </div>
            <div className="menu-grid">
              {group.items.map((item, index) => <ProductCard key={item.id} item={item} index={index} onAdd={onAdd} badgeLabel={group.label} />)}
            </div>
          </section>
        ))}
      </div>
      {filtered.length === 0 && <p className="no-results">No dishes match that search.</p>}
      <p className="menu-source-note">This catalogue combines ZURR dishes and platter details found in public listings, restaurant features and publicly accessible menu references. It may not represent the complete or current restaurant menu. Prices are shown only where a published source provided an amount; otherwise, please ask ZURR to confirm. Food photographs are illustrative references, not guaranteed photographs of ZURR's own plated servings, and remain subject to their original owners' image rights.</p>
    </section>
  );
}

export function CraftSection({ navigate }) {
  return (
    <section className="craft-section section-pad" id="craft">
      <div className="craft-copy">
        <span className="eyebrow">THE ZURR PROCESS / 01—03</span>
        <h2>From first spice<br /><em>to final char.</em></h2>
        <p>Explore the ingredients, seasoning and live-fire atmosphere that shape the menu. Browse the dishes and sharing platters available from ZURR.</p>
        <InternalLink to="/about" navigate={navigate} className="text-link">Discover our approach <ArrowUpRight size={15} /></InternalLink>
      </div>
      <div className="craft-tiles">
        <div className="craft-tile large"><img src="/images/qk-process-01-mughlai-marinade.webp" alt="Chicken pieces in a creamy spiced marinade, representative food photograph" loading="lazy" /><span>01 / THE MARINADE</span><b>Build the flavour.</b></div>
        <div className="craft-tile"><img src="/images/qk-process-02-skewer-preparation.webp" alt="Skewers prepared with herbs and spices, representative food photograph" loading="lazy" /><span>02 / THE PREPARATION</span><b>Hands on the craft.</b></div>
        <div className="craft-tile"><img src="/images/qk-process-03-charcoal-feast.webp" alt="Charcoal-grilled skewers served with fresh garnish, representative food photograph" loading="lazy" /><span>03 / THE TABLE</span><b>Made to share.</b></div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section className="reviews-section section-pad" id="reviews">
      <div className="reviews-score"><span className="eyebrow">GUEST IMPRESSIONS</span><strong>4.1<span>/5</span></strong><div className="stars"><Star /><Star /><Star /><Star /><Star /></div><p>Google business rating snapshot</p><a href={GOOGLE_SEARCH_URL} target="_blank" rel="noreferrer">Find ZURR on Google <ArrowUpRight size={14} /></a></div>
      <div className="reviews-quote"><span className="quote-mark">“</span><div><span className="eyebrow">A PLACE AT THE TABLE</span><h2>Good food is only<br />the beginning.</h2><p>Visit for a Turkish or Middle Eastern favourite, stay for the gathering. We look forward to welcoming you.</p></div><div className="review-meta"><span>SHANTINAGAR, DHAKA</span><span>PUBLIC LISTING SNAPSHOT · 2026</span></div></div>
    </section>
  );
}

export function ReservationSection({ onReserve, navigate }) {
  return (
    <section className="reservation-band section-pad">
      <div><span className="eyebrow">YOUR TABLE IS WAITING</span><h2>Gather around <em>the good stuff.</em></h2><p>Drop by or send a table request. We’ll confirm directly with you.</p></div>
      <div className="reservation-actions"><button className="button button-light" onClick={onReserve}><CalendarDays size={16} /> Request a table</button><InternalLink to="/contact" navigate={navigate} className="button button-outline-light">Contact the restaurant <ArrowUpRight size={15} /></InternalLink></div>
    </section>
  );
}

export function PageHero({ eyebrow, title, description, tone = 'green' }) {
  return (
    <section className={`page-hero page-hero-${tone}`}>
      <div className="site-container page-hero-inner">
        <span className="page-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  );
}

export function WhatsAppFloat() {
  return (
    <a className="whatsapp-float" href={whatsappLink('Assalamu alaikum, I would like to ask ZURR about the menu or an order.')} target="_blank" rel="noreferrer" aria-label="Message ZURR on WhatsApp">
      <span className="whatsapp-float-halo" aria-hidden="true" />
      <MessageCircle size={23} strokeWidth={2.1} />
      <span className="whatsapp-float-tooltip">Message ZURR</span>
    </a>
  );
}

export function Footer({ navigate }) {
  return (
    <footer className="site-footer">
      <div className="site-container footer-grid">
        <div className="footer-brand-block">
          <Brand navigate={navigate} />
          <p>Turkish and Middle Eastern favourites, generous platters and warm hospitality in Shantinagar.</p>
          <div className="footer-social">
            <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={18} /></a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
            <a href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer" aria-label="Google Maps"><MapPin size={18} /></a>
            <a href={GOOGLE_SEARCH_URL} target="_blank" rel="noreferrer" aria-label="Search ZURR on Google"><Search size={18} /></a>
          </div>
        </div>
        <div className="footer-column">
          <h3>QUICK LINKS</h3>
          <InternalLink to="/" navigate={navigate}>Home</InternalLink>
          <InternalLink to="/menu" navigate={navigate}>Menu</InternalLink>
          <InternalLink to="/about" navigate={navigate}>About Us</InternalLink>
          <InternalLink to="/contact" navigate={navigate}>Contact Us</InternalLink>
        </div>
        <div className="footer-column">
          <h3>HELP</h3>
          <InternalLink to="/help" navigate={navigate}>Help / FAQ</InternalLink>
          <InternalLink to="/privacy-policy" navigate={navigate}>Privacy Policy</InternalLink>
          <InternalLink to="/terms" navigate={navigate}>Terms & Conditions</InternalLink>
          <a href={MAP_URL} target="_blank" rel="noreferrer">Get Directions <ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-column footer-contact">
          <h3>CONTACT US</h3>
          <p><MapPin size={17} /> <span>{ADDRESS}, Bangladesh</span></p>
          <p><Clock3 size={17} /> <span>Sun–Thu & Sat · 1 PM–12 AM · Fri · 2 PM–12 AM</span></p>
          <a href={`tel:+${PHONE}`}><Phone size={17} /> {PHONE_DISPLAY}</a>
        </div>
      </div>
      <div className="footer-bottom-band">
        <div className="site-container footer-bottom">
          <span className="footer-bottom-location">SHANTINAGAR · DHAKA</span>
          <p>© {new Date().getFullYear()} ZURR — Zur Restaurant. All rights reserved.</p>
          <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export function ReservationModal({ open, onClose }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState('2');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  if (!open) return null;
  const minDate = new Date().toLocaleDateString('en-CA');
  const submit = (event) => {
    event.preventDefault();
    const message = `Hello ZURR — Zur Restaurant, I would like to request a table.\nName: ${name}\nDate: ${date}\nTime: ${time}\nGuests: ${guests}\nPhone: ${phone}\nNotes: ${notes || 'None'}\nPlease confirm availability.`;
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
  };
  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="reservation-modal" role="dialog" aria-modal="true" aria-labelledby="reservation-heading">
        <div className="modal-header"><div><span className="eyebrow">A TABLE BY THE FIRE</span><h2 id="reservation-heading">Request a reservation</h2></div><button className="icon-button" onClick={onClose} aria-label="Close reservation form"><X /></button></div>
        <p className="modal-intro">Share your preferred time and guest count. The restaurant will confirm your reservation through WhatsApp.</p>
        <form onSubmit={submit} className="booking-form">
          <label>Your name<input value={name} onChange={(event) => setName(event.target.value)} required placeholder="Name for the booking" /></label>
          <label>Mobile number<input value={phone} onChange={(event) => setPhone(event.target.value)} required type="tel" placeholder="Your contact number" /></label>
          <div className="form-row">
            <label>Date<input type="date" min={minDate} value={date} onChange={(event) => setDate(event.target.value)} required /></label>
            <label>Time<select value={time} onChange={(event) => setTime(event.target.value)}>{['12:00', '13:00', '14:00', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'].map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
          </div>
          <label>Guests<select value={guests} onChange={(event) => setGuests(event.target.value)}>{['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12+'].map((value) => <option key={value}>{value}</option>)}</select></label>
          <label>Additional notes<textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Occasion, seating preference or other details" rows="3" /></label>
          <button className="button button-primary full-width" type="submit">Send reservation request <ArrowUpRight size={16} /></button>
        </form>
      </section>
    </div>
  );
}

export {
  PHONE, PHONE_DISPLAY, ADDRESS, MAP_URL, FACEBOOK_URL, INSTAGRAM_URL, GOOGLE_MAPS_URL, GOOGLE_SEARCH_URL,
  menuItems, categories, kebabOptions, faqs,
};

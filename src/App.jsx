import React, { useCallback, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  currentPath, Header, Footer, ReservationModal, CartDrawer, WhatsAppFloat, money, whatsappLink,
} from './siteShared.jsx';
import HomePage from './pages/HomePage.jsx';
import MenuPage from './pages/MenuPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import CartPage from './pages/CartPage.jsx';
import HelpPage from './pages/HelpPage.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import TermsPage from './pages/TermsPage.jsx';
import OrdersPage from './pages/OrdersPage.jsx';
import CustomerProfileModal from './components/CustomerProfileModal.jsx';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const route = currentPath();
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(window.localStorage.getItem('zurr-cart') || '[]'); }
    catch { return []; }
  });
  const [reservationOpen, setReservationOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [orders, setOrders] = useState(() => {
    try { return JSON.parse(window.localStorage.getItem('zurr-order-enquiries') || '[]'); }
    catch { return []; }
  });
  const [customerProfile, setCustomerProfile] = useState(() => {
    try { return JSON.parse(window.localStorage.getItem('zurr-customer-profile') || 'null'); }
    catch { return null; }
  });
  const cartCount = cart.length;

  const navigate = () => {}; // InternalLink uses native href navigation for independent page URLs.

  const addToCart = (item) => {
    setCart((current) => [...current, { ...item, key: item.key || `${item.id || 'menu'}-${Date.now()}` }]);
    setCartDrawerOpen(true);
  };
  const removeFromCart = (key) => setCart((current) => current.filter((item) => item.key !== key));
  const orderCart = (items) => {
    const total = items.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
    const lines = items.map((item, index) => `${index + 1}. ${item.name} — ${item.price == null ? 'Price to confirm' : money(item.price)} (${item.detail || 'Standard selection'})`).join('\n');
    const customerLines = customerProfile
      ? `\nCustomer: ${customerProfile.name}\nMobile: ${customerProfile.phone}`
      : '';
    const hasUnpricedItems = items.some((item) => item.price == null || item.price === '');
    const totalLine = hasUnpricedItems
      ? (total > 0 ? `Priced items subtotal: ${money(total)}\nSome selected items need price confirmation.` : 'Estimated total: To be confirmed because some selected items have no published price.')
      : `Estimated total: ${money(total)}`;
    const message = `Hello ZURR — Zur Restaurant, I would like to enquire/order:\n${lines}${customerLines}\n${totalLine}\nPlease confirm availability and final price.`;
    const record = {
      id: `ZURR-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      items: items.map((item) => ({ ...item })),
      total,
      hasUnpricedItems,
      message,
    };
    setOrders((current) => [record, ...current].slice(0, 40));
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
  };
  const continueOrder = (order) => window.open(whatsappLink(order.message), '_blank', 'noopener,noreferrer');
  const removeOrder = (id) => setOrders((current) => current.filter((order) => order.id !== id));
  const saveCustomerProfile = (profile) => setCustomerProfile(profile);
  const closeCartDrawer = useCallback(() => setCartDrawerOpen(false), []);


  useEffect(() => {
    const titles = {
      '/': "ZURR — Zur Restaurant — Home",
      '/menu': "Menu — ZURR — Zur Restaurant",
      '/about': "About Us — ZURR — Zur Restaurant",
      '/about-us': "About Us — ZURR — Zur Restaurant",
      '/contact': "Contact — ZURR — Zur Restaurant",
      '/cart': "Cart — ZURR — Zur Restaurant",
      '/orders': "Orders — ZURR — Zur Restaurant",
      '/help': "Help & FAQ — ZURR — Zur Restaurant",
      '/faq': "Help & FAQ — ZURR — Zur Restaurant",
      '/privacy-policy': "Privacy Policy — ZURR — Zur Restaurant",
      '/terms': "Terms & Conditions — ZURR — Zur Restaurant",
      '/terms-and-conditions': "Terms & Conditions — ZURR — Zur Restaurant",
    };
    document.title = titles[route] || titles['/'];
  }, [route]);

  useEffect(() => {
    try { window.localStorage.setItem('zurr-cart', JSON.stringify(cart)); }
    catch (error) { console.warn('Cart could not be saved in this browser session.', error); }
  }, [cart]);

  useEffect(() => {
    try { window.localStorage.setItem('zurr-order-enquiries', JSON.stringify(orders)); }
    catch (error) { console.warn('Order enquiry history could not be saved in this browser session.', error); }
  }, [orders]);

  useEffect(() => {
    try {
      if (customerProfile) window.localStorage.setItem('zurr-customer-profile', JSON.stringify(customerProfile));
      else window.localStorage.removeItem('zurr-customer-profile');
    } catch (error) { console.warn('Customer details could not be saved in this browser session.', error); }
  }, [customerProfile]);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9, touchMultiplier: 1.15, anchors: true });
    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);
    const ticker = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);
    const revealContext = gsap.context(() => {
      gsap.utils.toArray('.menu-card, .craft-tile, .contact-info-card, .reviews-score, .reservation-band > div').forEach((element) => {
        gsap.fromTo(element, { y: 18, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.65, ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 93%', once: true },
        });
      });
    });
    ScrollTrigger.refresh();
    return () => {
      revealContext.revert();
      lenis.off('scroll', onScroll);
      lenis.destroy();
      gsap.ticker.remove(ticker);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [route]);

  let page;
  if (route === '/menu') page = <MenuPage onAdd={addToCart} navigate={navigate} />;
  else if (route === '/about' || route === '/about-us') page = <AboutPage navigate={navigate} />;
  else if (route === '/contact') page = <ContactPage onReserve={() => setReservationOpen(true)} />;
  else if (route === '/cart') page = <CartPage items={cart} onRemove={removeFromCart} onOrder={orderCart} navigate={navigate} />;
  else if (route === '/orders') page = <OrdersPage orders={orders} onContinue={continueOrder} onRemove={removeOrder} navigate={navigate} />;
  else if (route === '/help' || route === '/faq') page = <HelpPage />;
  else if (route === '/privacy-policy') page = <PrivacyPolicyPage />;
  else if (route === '/terms' || route === '/terms-and-conditions') page = <TermsPage />;
  else page = <HomePage onAdd={addToCart} onReserve={() => setReservationOpen(true)} navigate={navigate} />;

  return (
    <>
      <div id="top" />
      <Header
        cartCount={cartCount}
        navigate={navigate}
        activePath={route}
        onSignIn={() => setSignInOpen(true)}
        customerName={customerProfile?.name || ''}
        onViewCart={() => setCartDrawerOpen(true)}
      />
      {page}
      <CartDrawer
        open={cartDrawerOpen}
        items={cart}
        onClose={closeCartDrawer}
        onRemove={removeFromCart}
        onAdd={addToCart}
        navigate={navigate}
      />
      <Footer navigate={navigate} />
      <WhatsAppFloat />
      <ReservationModal open={reservationOpen} onClose={() => setReservationOpen(false)} />
      <CustomerProfileModal
        open={signInOpen}
        profile={customerProfile}
        onClose={() => setSignInOpen(false)}
        onSave={saveCustomerProfile}
        onClear={() => setCustomerProfile(null)}
      />
    </>
  );
}

export default App;

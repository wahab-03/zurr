import React from 'react';
import { ArrowRight, ArrowUpRight, Flame, Minus, ShoppingBag } from 'lucide-react';
import { PageHero, InternalLink, money, priceLabel } from '../siteShared.jsx';

export default function CartPage({ items, onRemove, onOrder, navigate }) {
  const total = items.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  const hasUnpricedItems = items.some((item) => item.price == null || item.price === '');
  return (
    <main>
      <PageHero eyebrow="YOUR SELECTION" title="Shopping Cart" description="Review your ZURR selection before sending your order enquiry." />
      <section className="cart-page-section section-pad">
        {items.length === 0 ? (
          <div className="cart-empty-panel">
            <span className="empty-cart-icon"><ShoppingBag size={34} /></span>
            <span className="eyebrow">YOUR CART IS EMPTY</span>
            <h2>Something delicious is missing.</h2>
            <p>Add a dish or sharing platter from the ZURR menu to get started.</p>
            <InternalLink to="/menu" navigate={navigate} className="button button-primary">Explore the menu <ArrowRight size={15} /></InternalLink>
          </div>
        ) : (
          <div className="cart-page-layout">
            <div className="cart-items-panel">
              <div className="cart-panel-heading"><h2>Your selection</h2><span>{items.length} {items.length === 1 ? 'item' : 'items'}</span></div>
              {items.map((item) => (
                <article className="cart-page-line" key={item.key}>
                  <div className="cart-page-thumb">{item.image ? <img src={item.image} alt="" /> : <Flame size={23} />}</div>
                  <div className="cart-page-item"><strong>{item.name}</strong><small>{item.detail}</small></div>
                  <b className="cart-page-price">{priceLabel(item.price)}</b>
                  <button className="remove-button" onClick={() => onRemove(item.key)} aria-label={`Remove ${item.name}`}><Minus size={15} /></button>
                </article>
              ))}
              <InternalLink to="/menu" navigate={navigate} className="continue-shopping">← Continue browsing</InternalLink>
            </div>
            <aside className="cart-summary-panel">
              <span className="eyebrow">ORDER SUMMARY</span>
              <h2>Estimated total</h2>
              <div className="cart-summary-total"><span>{hasUnpricedItems ? (total > 0 ? 'Priced-items subtotal' : 'Total to confirm') : `${items.length} ${items.length === 1 ? 'item' : 'items'}`}</span><strong>{hasUnpricedItems && total === 0 ? 'To be confirmed' : money(total)}</strong></div>
              <p>{hasUnpricedItems ? 'Some selected dishes do not have a verified public price and are excluded from this subtotal. ZURR will confirm the final amount.' : 'Estimate based on published menu information. ZURR confirms final availability and pricing.'}</p>
              <button className="button button-primary full-width" onClick={() => onOrder(items)}>Continue on WhatsApp <ArrowUpRight size={15} /></button>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}

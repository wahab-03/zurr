import React from 'react';
import { ArrowUpRight, ClipboardList, Clock3, MessageCircle, ShoppingBag, Trash2 } from 'lucide-react';
import { InternalLink, PageHero, money, priceLabel } from '../siteShared.jsx';

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Date unavailable';
  return new Intl.DateTimeFormat('en-BD', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}

export default function OrdersPage({ orders = [], onContinue, onRemove, navigate }) {
  return (
    <main>
      <PageHero eyebrow="YOUR ZURR JOURNEY" title="Orders & enquiries" description="Review the order enquiries you have prepared on this device and continue a WhatsApp request when you need to." />
      <section className="orders-page-section section-pad">
        <div className="orders-page-inner">
          <div className="orders-page-heading">
            <div><span className="eyebrow">LOCAL ORDER HISTORY</span><h2>Your requests <em>at a glance.</em></h2></div>
            <span className="orders-total-count">{orders.length} {orders.length === 1 ? 'REQUEST' : 'REQUESTS'}</span>
          </div>
          <div className="orders-storage-note"><Clock3 size={16} /><p>These records are saved only in this browser. Opening WhatsApp does not confirm that an order was sent, accepted or prepared; the restaurant must confirm every request directly.</p></div>
          {orders.length === 0 ? (
            <div className="orders-empty-panel">
              <span className="orders-empty-icon"><ClipboardList size={30} /></span>
              <span className="eyebrow">NO REQUESTS YET</span>
              <h3>Your next favourite starts with a selection.</h3>
              <p>Choose dishes from the menu, add them to your cart, then prepare an order enquiry.</p>
              <InternalLink to="/menu" navigate={navigate} className="button button-primary">Explore the menu <ArrowUpRight size={15} /></InternalLink>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <article className="order-history-card" key={order.id}>
                  <div className="order-history-topline">
                    <div><span className="order-history-id">{order.id}</span><span className="order-history-status">Prepared for WhatsApp</span></div>
                    <button className="order-history-remove" type="button" onClick={() => onRemove(order.id)} aria-label={`Remove local request ${order.id}`}><Trash2 size={15} /></button>
                  </div>
                  <div className="order-history-meta"><span><Clock3 size={13} /> {formatDate(order.createdAt)}</span><span><ShoppingBag size={13} /> {order.items?.length || 0} {(order.items?.length || 0) === 1 ? 'item' : 'items'}</span></div>
                  <div className="order-history-items">
                    {(order.items || []).map((item, index) => <div key={`${order.id}-${item.key || item.name}-${index}`}><span>{item.name}<small>{item.detail}</small></span><b>{priceLabel(item.price)}</b></div>)}
                  </div>
                  <div className="order-history-bottom"><span>ESTIMATED TOTAL<strong>{order.hasUnpricedItems ? (order.total > 0 ? `${money(order.total)} + price to confirm` : 'To be confirmed') : money(order.total || 0)}</strong></span><button className="button button-primary" type="button" onClick={() => onContinue(order)}><MessageCircle size={15} /> Continue on WhatsApp <ArrowUpRight size={14} /></button></div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

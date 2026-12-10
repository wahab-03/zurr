import React from 'react';
import { ArrowUpRight, CalendarDays, Clock3, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero, ADDRESS, MAP_URL, PHONE, PHONE_DISPLAY } from '../siteShared.jsx';

export default function ContactPage({ onReserve }) {
  const details = [
    { Icon: MapPin, label: 'Visit us', value: ADDRESS, href: MAP_URL },
    { Icon: Phone, label: 'Call the restaurant', value: PHONE_DISPLAY, href: `tel:+${PHONE}` },
    { Icon: Clock3, label: 'Opening hours', value: 'Please contact the restaurant to confirm today’s hours.' },
    { Icon: Mail, label: 'Order enquiries', value: 'Send an order request through WhatsApp from your cart.' },
  ];
  return (
    <main>
      <PageHero eyebrow="CONTACT ZURR" title="We’d love to hear from you." description="From choosing a favourite dish to planning a get-together, our team is here to help. Find us in Shantinagar or get in touch before your visit." tone="soft" />
      <section className="contact-section section-pad">
        <div className="contact-intro"><span className="eyebrow">FIND ZURR</span><h2>Good food starts <em>with a conversation.</em></h2><p>Need help choosing from the menu, arranging a platter or planning a visit? Reach out using the details below. We will be happy to guide you. Orders and reservations are requests until the restaurant confirms them directly.</p></div>
        <div className="contact-card-grid">
          {details.map(({ Icon, label, value, href }) => (
            <article className="contact-info-card" key={label}><span className="contact-info-icon"><Icon size={21} /></span><span className="contact-info-label">{label}</span>{href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>{value}</a> : <p>{value}</p>}</article>
          ))}
        </div>
        <div className="location-panel">
          <div><span className="eyebrow">SHANTINAGAR · DHAKA</span><h3>Your table is waiting in Shantinagar.</h3><p>{ADDRESS}</p><a href={MAP_URL} target="_blank" rel="noreferrer" className="button button-primary">Get directions <ArrowUpRight size={15} /></a></div>
          <div className="map-art" aria-label="Location information for ZURR in Shantinagar"><span className="map-grid-lines" /><span className="map-pin"><MapPin size={25} /></span><strong>SHANTINAGAR</strong><small>DHAKA, BANGLADESH</small></div>
        </div>
        <div className="contact-reserve"><div><span className="eyebrow">PLANNING A VISIT?</span><h3>Request a table.</h3><p>Share your preferred date, time and number of guests. We will pass your request to the restaurant, and the team will confirm availability with you directly.</p></div><button className="button button-primary" onClick={onReserve}><CalendarDays size={16} /> Request a reservation</button></div>
      </section>
    </main>
  );
}

import React from 'react';
import { ChevronDown } from 'lucide-react';
import { PageHero, faqs } from '../siteShared.jsx';

export default function HelpPage() {
  return (
    <main>
      <PageHero eyebrow="HELP & SUPPORT" title="Frequently Asked Questions" description="Quick answers about menu browsing, dish details, orders and reservations." />
      <section className="faq-section section-pad">
        <div className="faq-list">
          {faqs.map((item, index) => (
            <details className="faq-card" key={item.q} open={index === 0}>
              <summary><span>{item.q}</span><ChevronDown size={18} /></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}

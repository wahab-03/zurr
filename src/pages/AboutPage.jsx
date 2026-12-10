import React from 'react';
import { ArrowRight, ArrowUpRight, ChefHat, Flame, Utensils } from 'lucide-react';
import { PageHero, InternalLink } from '../siteShared.jsx';

export default function AboutPage({ navigate }) {
  return (
    <main>
      <PageHero eyebrow="ABOUT ZURR · ZUR RESTAURANT" title="A table of Turkish & Middle Eastern flavours." description="A welcoming Shantinagar table for Turkish, Pakistani and Middle Eastern favourites, generous platters and meals worth sharing." tone="soft" />
      <section className="story-section section-pad">
        <div className="story-panel">
          <div className="story-image-wrap"><img src="/images/marinade-preparation-concept.webp" alt="A chef preparing traditional marinated kabab skewers by hand" loading="lazy" /></div>
          <div className="story-copy">
            <span className="eyebrow">OUR APPROACH</span>
            <h2>A little warmth, a lot of flavour — made for sharing.</h2>
            <p>At ZURR, the experience brings together the smoky aromas of the grill, rich spices and Turkish, Pakistani and Middle Eastern-inspired flavours. The publicly listed menu includes grilled kebabs, comforting curries, pide and breads, rice dishes, sharing platters and desserts.</p>
            <p>Whether you are stopping by for a favourite or planning a meal with a group, explore the menu and send an order enquiry directly to our team. Menu availability and unlisted prices should be confirmed with the restaurant before ordering.</p>
            <InternalLink to="/menu" navigate={navigate} className="button button-primary">Explore the menu <ArrowRight size={15} /></InternalLink>
          </div>
        </div>
      </section>
      <section className="about-process-section section-pad">
        <div className="ornament-heading"><span /><b>✦</b><h2>Flavour, fire & hospitality</h2><b>✦</b><span /></div>
        <p className="centered-copy">Smoky aromas, rich spices and the pleasure of sharing — at the heart of a visit to ZURR.</p>
        <div className="about-process-grid">
          <article><span>01</span><Flame size={25} /><h3>Rich, layered flavour</h3><p>A blend of aromatic seasoning and Turkish, Pakistani and Middle Eastern-inspired dishes.</p></article>
          <article><span>02</span><ChefHat size={25} /><h3>The character of the grill</h3><p>Grilled dishes bring depth, warmth and a distinctive smoky character to the menu.</p></article>
          <article><span>03</span><Utensils size={25} /><h3>Made to gather</h3><p>From individual plates to generous Iftar and Suhoor platters, there is room at the table for everyone.</p></article>
        </div>
      </section>
      <section className="about-cta section-pad"><div><span className="eyebrow">THE ZURR TABLE</span><h2>Come for the flavours.<br /><em>Stay for the moments.</em></h2><p>Discover your next favourite, plan a shared platter or speak with our Shantinagar team.</p><InternalLink to="/contact" navigate={navigate} className="button button-light">Visit us <ArrowUpRight size={15} /></InternalLink></div></section>
    </main>
  );
}

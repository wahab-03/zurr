import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageHero, MenuSection, InternalLink } from '../siteShared.jsx';

export default function MenuPage({ onAdd, navigate }) {
  return (
    <main>
      <PageHero eyebrow="FROM OUR KITCHEN" title="Explore Our Menu" description="Explore ZURR’s publicly listed Turkish, Pakistani and Middle Eastern dishes, including kebabs, starters, curries, rice, pide, breads, platters and desserts. Published prices are shown where available; unlisted prices can be confirmed with the restaurant." />
      <MenuSection onAdd={onAdd} />
      <div className="menu-bottom-cta section-pad"><div><span className="eyebrow">MAKE IT YOURS</span><h2>Choose your next <em>ZURR favourite.</em></h2><p>Explore featured ZURR dishes and see their photos and published prices.</p></div><InternalLink to="/#builder" navigate={navigate} className="button button-primary">Choose a dish <ArrowRight size={15} /></InternalLink></div>
    </main>
  );
}

import React from 'react';
import KababSearSection from '../components/KababSearSection.jsx';
import KababHeatExperience from '../components/KababHeatExperience.jsx';
import { HeroStory, BestSellersSection, CategorySection, PlatterBuilder, CraftSection, ReviewsSection, ReservationSection } from '../siteShared.jsx';

export default function HomePage({ onAdd, onReserve, navigate }) {
  return (
    <main>
      <HeroStory navigate={navigate} />
      <div className="after-hero-intro"><span>TURKISH & MIDDLE EASTERN DINING</span><span>SHANTINAGAR · DHAKA</span></div>
      <BestSellersSection onAdd={onAdd} navigate={navigate} />
      <CategorySection navigate={navigate} />
      <PlatterBuilder onAdd={onAdd} />
      <KababHeatExperience />
      <CraftSection navigate={navigate} />
      <KababSearSection />
      <ReviewsSection />
      <ReservationSection onReserve={onReserve} navigate={navigate} />
    </main>
  );
}

import React from 'react';
import LegalPageLayout from './LegalPageLayout.jsx';
import { PHONE_DISPLAY } from '../siteShared.jsx';

const termsSections = [
  ['Menu information', 'Menu descriptions, portions and prices are provided as a reference. Availability and prices may change, and some items do not currently have a verified price. Confirm the final details with the restaurant.'],
  ['Order requests', 'Adding items to the cart prepares an order enquiry. Continuing to WhatsApp does not itself mean the restaurant has accepted the order. An order is confirmed only when the restaurant responds and agrees the details.'],
  ['Dish selector prices', 'The Home page dish selector displays the published menu price for the selected ZURR dish. Availability and the final price are confirmed by the restaurant before an order is accepted.'],
  ['Reservations', 'A reservation form sends a request with your preferred date, time and guest count. The request is not a confirmed booking until the restaurant replies and confirms it.'],
  ['Changes and questions', `For changes, cancellations or questions about an order or reservation, contact the restaurant directly at ${PHONE_DISPLAY}.`],
];

export default function TermsPage() {
  return <LegalPageLayout title="Terms & Conditions" sections={termsSections} />;
}

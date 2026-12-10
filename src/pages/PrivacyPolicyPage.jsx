import React from 'react';
import LegalPageLayout from './LegalPageLayout.jsx';
import { PHONE_DISPLAY } from '../siteShared.jsx';

const privacySections = [
  ['Information you provide', 'When you prepare an order or reservation request, information such as your name, phone number, requested date, guest count and selected dishes may be included in a message that you choose to send to the restaurant through WhatsApp.'],
  ['How the information is used', 'The information in your message is used by the restaurant to respond to your enquiry, check availability and discuss the details of your order or reservation.'],
  ['Website storage', 'The cart, locally prepared order-enquiry history, and optional guest name/mobile profile may be stored in your browser local storage on this device. They are not synced to a restaurant server. The Sign In option is a device-only convenience profile, not secure online authentication; this website does not currently provide password- or OTP-verified customer accounts. The site does not collect payment-card details.'],
  ['Sharing and service providers', 'When you choose to continue through WhatsApp, the information in the prepared message is sent to that service. Do not include information that is not needed for your enquiry.'],
  ['Contact', `For questions about an order enquiry or the information you shared with the restaurant, contact ${PHONE_DISPLAY}.`],
];

export default function PrivacyPolicyPage() {
  return <LegalPageLayout title="Privacy Policy" sections={privacySections} />;
}

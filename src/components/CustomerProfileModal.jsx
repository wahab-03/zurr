import React, { useEffect, useState } from 'react';
import { Check, UserRound, X } from 'lucide-react';

export default function CustomerProfileModal({ open, profile, onClose, onSave, onClear }) {
  const [name, setName] = useState(profile?.name || '');
  const [phone, setPhone] = useState(profile?.phone || '');

  useEffect(() => {
    if (!open) return;
    setName(profile?.name || '');
    setPhone(profile?.phone || '');
  }, [open, profile]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const submit = (event) => {
    event.preventDefault();
    onSave({ name: name.trim(), phone: phone.trim(), savedAt: new Date().toISOString() });
    onClose();
  };

  return (
    <div className="modal-backdrop customer-profile-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="reservation-modal customer-profile-modal" role="dialog" aria-modal="true" aria-labelledby="customer-profile-heading">
        <div className="modal-header">
          <div>
            <span className="eyebrow">YOUR ZURR DETAILS</span>
            <h2 id="customer-profile-heading">{profile ? 'Your profile' : 'Sign in'}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close sign-in panel"><X /></button>
        </div>
        <p className="modal-intro">Save your name and mobile number on this device so they can be included in future order enquiries.</p>
        <form onSubmit={submit} className="booking-form">
          <label>Full name<input value={name} onChange={(event) => setName(event.target.value)} required autoComplete="name" placeholder="Your name" maxLength={80} /></label>
          <label>Mobile number<input value={phone} onChange={(event) => setPhone(event.target.value)} required type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 01XXXXXXXXX" maxLength={24} /></label>
          <div className="customer-profile-notice">
            <UserRound size={16} />
            <p>This is a device-only guest profile. Secure online account authentication is not connected to this website yet. Your details are not verified with a password or OTP.</p>
          </div>
          <button className="button button-primary full-width" type="submit"><Check size={16} /> Save details on this device</button>
          {profile && <button className="customer-profile-remove" type="button" onClick={() => { onClear(); onClose(); }}>Remove saved details</button>}
        </form>
      </section>
    </div>
  );
}

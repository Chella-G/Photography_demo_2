import { useState } from 'react';
import { X, MessageCircle } from 'lucide-react';
import { STUDIO } from '../data/studioData';
import './AvailabilityModal.css';

const EVENT_OPTIONS = [
  'Muhurtham / Main Wedding',
  'Evening Reception',
  'Sangeet / Mehendi',
  'Engagement',
];

const SERVICE_OPTIONS = ['Photography', '4K Cinematography', 'Pre-Wedding Shoot'];

export default function AvailabilityModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [city, setCity] = useState('');
  const [events, setEvents] = useState(['Muhurtham / Main Wedding']);
  const [services, setServices] = useState(['Photography']);

  if (!isOpen) return null;

  const toggleItem = (list, setList, item) => {
    setList(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      `Hi ${STUDIO.name}, I'd like to check wedding date availability:`,
      name ? `Name: ${name}` : null,
      phone ? `Phone: ${phone}` : null,
      `Target Date: ${date || 'Not specified'}`,
      `City / Region: ${city || 'Not specified'}`,
      `Events: ${events.join(', ') || 'None selected'}`,
      `Services: ${services.join(', ') || 'None selected'}`,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent(lines)}`,
      '_blank',
      'noopener,noreferrer'
    );
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" aria-label="Close modal" onClick={onClose}>
          <X size={20} />
        </button>

        <span className="eyebrow">Date Availability Tool</span>
        <h2 className="modal-title">Check Date Availability</h2>
        <p className="modal-sub">{STUDIO.seasonNote}</p>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-field">
              <label className="form-label">Your Name (Optional)</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Arun & Priya"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label className="form-label">Phone / WhatsApp Number</label>
              <input
                type="tel"
                className="form-input"
                placeholder="+91 98400 00000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label className="form-label">Target Wedding Date *</label>
              <input
                type="date"
                required
                className="form-input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label className="form-label">City / Region *</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="Chennai, Madurai, Goa..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
          </div>

          <div className="form-field">
            <label className="form-label">Functions / Events</label>
            <div className="chip-group">
              {EVENT_OPTIONS.map((ev) => (
                <button
                  key={ev}
                  type="button"
                  className={`chip-btn ${events.includes(ev) ? 'chip-btn--active' : ''}`}
                  onClick={() => toggleItem(events, setEvents, ev)}
                >
                  {ev}
                </button>
              ))}
            </div>
          </div>

          <div className="form-field">
            <label className="form-label">Services Required</label>
            <div className="chip-group">
              {SERVICE_OPTIONS.map((sv) => (
                <button
                  key={sv}
                  type="button"
                  className={`chip-btn ${services.includes(sv) ? 'chip-btn--active' : ''}`}
                  onClick={() => toggleItem(services, setServices, sv)}
                >
                  {sv}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
            <MessageCircle size={17} />
            <span>Check Availability via WhatsApp</span>
          </button>
        </form>
      </div>
    </div>
  );
}

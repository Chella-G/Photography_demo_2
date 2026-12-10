import { MapPin, Phone, Mail, MessageCircle, Calendar } from 'lucide-react';
import { STUDIO } from '../data/studioData';

export default function Contact({ onOpenAvailability }) {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Get In Touch</span>
          <h1>Planning a Wedding?</h1>
          <p>
            {STUDIO.seasonNote} Reach out via WhatsApp, visit our Chennai studio, or check your
            muhurtham dates directly.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div
              style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1.75rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>
                <MapPin size={18} />
                <span style={{ fontSize: '0.78rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600 }}>
                  Studio Address
                </span>
              </div>
              <p style={{ color: 'var(--text-primary)', fontSize: '1.02rem' }}>{STUDIO.address}</p>
            </div>

            <div
              style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1.75rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>
                <Phone size={18} />
                <span style={{ fontSize: '0.78rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600 }}>
                  Phone &amp; WhatsApp
                </span>
              </div>
              <p style={{ color: 'var(--text-primary)', fontSize: '1.02rem' }}>{STUDIO.phone}</p>
            </div>

            <div
              style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1.75rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>
                <Mail size={18} />
                <span style={{ fontSize: '0.78rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600 }}>
                  Email
                </span>
              </div>
              <p style={{ color: 'var(--text-primary)', fontSize: '1.02rem' }}>{STUDIO.email}</p>
            </div>
          </div>

          <div
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-gold)',
              borderRadius: 'var(--radius-lg)',
              padding: 'clamp(1.75rem, 3.5vw, 2.75rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <span className="eyebrow">Direct Enquiry</span>
            <h2 style={{ fontSize: '2.1rem', marginBottom: '0.85rem' }}>
              Reserve Your 2026–2027 Dates
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Share your wedding dates, city, and events using our Date Availability tool, or start a
              direct WhatsApp conversation with our lead producer.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <button type="button" className="btn btn-primary" onClick={onOpenAvailability}>
                <Calendar size={17} />
                <span>Open Date Availability Tool</span>
              </button>
              <a
                href={`https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent(
                  "Hi, I'd like to visit your studio in Chennai."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <MessageCircle size={17} />
                <span>Direct WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>

        <div className="container" style={{ marginTop: '3rem' }}>
          <div
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: '1.25rem 1.75rem', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div>
                <span className="eyebrow" style={{ marginBottom: '0.25rem' }}>Studio Map</span>
                <div style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>{STUDIO.address}</div>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STUDIO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                Open in Google Maps ↗
              </a>
            </div>
            <iframe
              title="Kavin & Co. Chennai Studio Map"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(STUDIO.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="360"
              style={{ border: 0, display: 'block', filter: 'grayscale(20%) invert(90%) contrast(92%)' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}

import { useState } from 'react';
import { Check, ChevronDown, Calendar } from 'lucide-react';
import { OFFERINGS, FAQS } from '../data/studioData';

export default function Services({ onOpenAvailability }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Tailored Offerings</span>
          <h1>What We Offer</h1>
          <p>
            Transparent, customizable photography and 4K cinema collections crafted around your
            events, family traditions, and timeline.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          {OFFERINGS.map((item) => (
            <article
              key={item.id}
              style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ aspectRatio: '16 / 9', overflow: 'hidden' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  loading="lazy"
                />
              </div>
              <div style={{ padding: '1.75rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                  <span style={{ fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-gold)' }}>
                    {item.tag}
                  </span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent-gold-light)' }}>
                    {item.price}
                  </span>
                </div>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>{item.title}</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: '1.25rem' }}>
                  {item.description}
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.75rem', flex: 1 }}>
                  {item.deliverables.map((del) => (
                    <li key={del} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                      <Check size={15} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
                <button type="button" className="btn btn-outline btn-sm" onClick={onOpenAvailability}>
                  <Calendar size={15} />
                  <span>Enquire for This Package</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: '820px' }}>
          <span className="eyebrow">Frequently Asked</span>
          <h2 className="section-title" style={{ marginBottom: '2rem' }}>
            Questions &amp; Answers
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    style={{
                      width: '100%',
                      padding: '1.25rem 1.5rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      textAlign: 'left',
                      fontWeight: 600,
                      fontSize: '1rem',
                    }}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        color: 'var(--accent-gold)',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 1.5rem 1.25rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

import { CheckCircle2, MapPin, Award } from 'lucide-react';
import { STUDIO, STATS, GUARANTEES } from '../data/studioData';

export default function About({ onOpenAvailability }) {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">The Studio</span>
          <h1>Photographer&apos;s Perspective</h1>
          <p>{STUDIO.subtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div
            style={{
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              border: '1px solid var(--border-gold)',
              aspectRatio: '4 / 5',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85"
              alt="Kavin & Co. Studio Camera"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-gold)', fontSize: '0.82rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              <Award size={16} />
              <span>{STUDIO.award}</span>
            </div>
            <h2 className="section-title">Let&apos;s craft your wedding story</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Founded in Chennai, {STUDIO.name} is a collective of visual storytellers, editors, and
              cinematographers dedicated to preserving South Indian and destination weddings with
              quiet elegance.
            </p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Instead of manufacturing stiff poses, we blend into the rhythm of your home—earning
              the trust of grandparents, siblings, and friends so every frame feels unmistakably
              yours.
            </p>

            <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap', paddingBlock: '1.5rem', borderBlock: '1px solid var(--border-subtle)', marginBottom: '2rem' }}>
              {STATS.map((s) => (
                <div key={s.label}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.1rem', color: 'var(--accent-gold-light)', lineHeight: 1 }}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <button type="button" className="btn btn-primary" onClick={onOpenAvailability}>
              Check Date Availability
            </button>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container grid-2">
          <div>
            <span className="eyebrow">Factual Guarantees</span>
            <h2 className="section-title">Our Promise on Your Wedding Day</h2>
            <ul className="guarantee-list">
              {GUARANTEES.map((g) => (
                <li key={g} className="guarantee-item">
                  <CheckCircle2 size={18} className="guarantee-icon" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '2rem',
            }}
          >
            <span className="eyebrow">Regions Served</span>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>Local &amp; Destination</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Based in {STUDIO.location}, we travel seamlessly across South India and destination
              venues worldwide.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {STUDIO.regions.map((region) => (
                <span
                  key={region}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.45rem 0.9rem',
                    border: '1px solid var(--border-gold)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.82rem',
                    color: 'var(--accent-gold-light)',
                  }}
                >
                  <MapPin size={13} />
                  {region}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

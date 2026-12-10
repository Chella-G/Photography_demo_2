import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, CheckCircle2, Award, ChevronDown, Sparkles } from 'lucide-react';
import { STUDIO, STATS, GUARANTEES, STORIES, OFFERINGS, TESTIMONIALS, FAQS } from '../data/studioData';
import './Home.css';

export default function Home({ onOpenAvailability }) {
  const [openFaq, setOpenFaq] = useState(0);
  const featured = STORIES.filter((s) => s.featured);
  const triptychStories = featured.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <div className="hero__badge">
              <Award size={14} />
              <span>{STUDIO.award}</span>
            </div>
            <h1 className="hero__title">
              Real Wedding Stories, Kept <em>Alive</em>
            </h1>
            <p className="hero__desc">{STUDIO.subtitle}</p>
            <div className="hero__cta">
              <button type="button" className="btn btn-primary" onClick={onOpenAvailability}>
                <Calendar size={16} />
                <span>Check Availability</span>
              </button>
              <Link to="/stories" className="btn btn-outline">
                <span>View Stories</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="hero__stats">
              {STATS.map((st) => (
                <div key={st.label} className="hero__stat">
                  <div className="hero__stat-val">{st.value}</div>
                  <div className="hero__stat-label">{st.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero__triptych" aria-label="Featured wedding photography showcase">
            {triptychStories.map((story, idx) => (
              <Link
                key={story.id}
                to="/stories"
                className={`hero__triptych-card hero__triptych-card--${idx + 1}`}
              >
                <img
                  src={story.cover}
                  alt={story.couple}
                  className="hero__triptych-img"
                />
                <div className="hero__triptych-overlay">
                  <span className="hero__triptych-index">0{idx + 1}</span>
                  <div>
                    <div className="hero__triptych-title">{story.couple}</div>
                    <div className="hero__triptych-loc">{story.location}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="home-section-head">
            <div>
              <span className="eyebrow">Real Wedding Documentaries</span>
              <h2 className="section-title">Featured Stories</h2>
            </div>
            <Link to="/stories" className="btn btn-outline btn-sm">
              <span>Explore All Stories</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-3">
            {featured.map((story, idx) => (
              <article key={story.id} className="story-card">
                <div className="story-card__media">
                  <img
                    src={story.cover}
                    alt={story.couple}
                    className="story-card__img"
                    loading="lazy"
                  />
                  <span className="story-card__num">0{idx + 1}</span>
                </div>
                <div className="story-card__body">
                  <div className="story-card__meta">{story.category}</div>
                  <h3 className="story-card__title">{story.couple}</h3>
                  <div className="story-card__loc">{story.location}</div>
                  <p className="story-card__excerpt">{story.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container home-guarantees-grid">
          <div>
            <span className="eyebrow">Behind The Camera</span>
            <h2 className="section-title">Why Couples Choose {STUDIO.name}</h2>
            <p className="section-subtitle">
              We believe your wedding day should feel like a celebration, not a production schedule.
              Our factual guarantees keep the focus on your family and rituals.
            </p>
            <ul className="guarantee-list">
              {GUARANTEES.map((g) => (
                <li key={g} className="guarantee-item">
                  <CheckCircle2 size={18} className="guarantee-icon" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="offerings-grid">
            {OFFERINGS.slice(0, 4).map((item) => (
              <div key={item.id} className="offering-tile">
                <div className="offering-tile__tag">
                  <Sparkles size={12} />
                  <span>{item.tag}</span>
                </div>
                <h3 className="offering-tile__title">{item.title}</h3>
                <p className="offering-tile__price">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <span className="eyebrow">Kind Words</span>
          <h2 className="section-title home-testimonials-title">
            From Couples &amp; Families
          </h2>
          <div className="grid-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.couple} className="testimonial-card">
                <p className="testimonial-quote">“{t.quote}”</p>
                <div className="testimonial-author">
                  <img
                    src={t.avatar}
                    alt={t.couple}
                    className="testimonial-avatar"
                    loading="lazy"
                  />
                  <div>
                    <div className="testimonial-name">{t.couple}</div>
                    <div className="testimonial-loc">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container faq-container">
          <span className="eyebrow">Frequently Asked</span>
          <h2 className="section-title faq-title">Questions &amp; Answers</h2>

          <div className="faq-list">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={18} className="faq-chevron" />
                  </button>
                  {isOpen && <div className="faq-answer">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

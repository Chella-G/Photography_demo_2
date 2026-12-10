import { useState } from 'react';
import { X } from 'lucide-react';
import { STORIES } from '../data/studioData';

const CATEGORIES = ['All', 'Muhurtham', 'Heritage Wedding', 'Reception', 'Pre-Wedding', 'Destination'];

export default function Stories() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedStory, setSelectedStory] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? STORIES
      : STORIES.filter((s) => s.category === activeCategory);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Portfolio</span>
          <h1>Real Wedding Stories</h1>
          <p>
            Every wedding carries its own rhythm, light, and family warmth. Explore our recent
            documentaries across South India and destination venues.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '2rem' }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip-btn ${activeCategory === cat ? 'chip-btn--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid-3">
          {filtered.map((story) => (
            <article
              key={story.id}
              className="story-card"
              style={{ cursor: 'pointer' }}
              onClick={() => setSelectedStory(story)}
            >
              <div className="story-card__media">
                <img src={story.cover} alt={story.couple} className="story-card__img" loading="lazy" />
              </div>
              <div className="story-card__body">
                <div className="story-card__meta">
                  {story.category} · {story.date}
                </div>
                <h2 className="story-card__title">{story.couple}</h2>
                <div className="story-card__loc">{story.location}</div>
                <p className="story-card__excerpt">{story.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedStory && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={() => setSelectedStory(null)}>
          <div className="modal-panel" style={{ maxWidth: '720px' }} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close story"
              onClick={() => setSelectedStory(null)}
            >
              <X size={20} />
            </button>
            <img
              src={selectedStory.cover}
              alt={selectedStory.couple}
              style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}
            />
            <span className="eyebrow">{selectedStory.category}</span>
            <h2 className="modal-title">{selectedStory.couple}</h2>
            <p style={{ color: 'var(--accent-gold)', fontSize: '0.9rem', marginBottom: '0.9rem' }}>
              {selectedStory.location}
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>{selectedStory.excerpt}</p>
          </div>
        </div>
      )}
    </>
  );
}

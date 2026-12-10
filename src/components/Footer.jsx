import { Link } from 'react-router-dom';
import { Instagram, MessageCircle, Calendar } from 'lucide-react';
import { STUDIO } from '../data/studioData';
import './Footer.css';

export default function Footer({ onOpenAvailability }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__masthead">
          <div className="footer__brand-block">
            <span className="footer__eyebrow">Fine Art Wedding Studio</span>
            <div className="footer__brand-title">{STUDIO.name}</div>
            <p className="footer__desc">{STUDIO.subtitle}</p>
          </div>

          <div className="footer__availability">
            <div className="footer__availability-label">Date Availability</div>
            <p className="footer__availability-text">{STUDIO.seasonNote}</p>
            <button
              type="button"
              className="btn btn-primary btn-sm footer__availability-btn"
              onClick={onOpenAvailability}
            >
              <Calendar size={14} />
              <span>Check Your Dates</span>
            </button>
          </div>
        </div>

        <div className="footer__columns">
          <div className="footer__col">
            <div className="footer__col-title">Offerings</div>
            <ul className="footer__list">
              <li>
                <Link to="/services" className="footer__link">
                  Wedding Photography
                </Link>
              </li>
              <li>
                <Link to="/services" className="footer__link">
                  Cinematic Wedding Films
                </Link>
              </li>
              <li>
                <Link to="/services" className="footer__link">
                  Pre-Wedding Shoot Sessions
                </Link>
              </li>
              <li>
                <Link to="/services" className="footer__link">
                  Receptions &amp; Engagements
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <div className="footer__col-title">Explore</div>
            <ul className="footer__list">
              <li>
                <Link to="/" className="footer__link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/stories" className="footer__link">
                  Real Wedding Stories
                </Link>
              </li>
              <li>
                <Link to="/about" className="footer__link">
                  About the Studio
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer__link">
                  Contact &amp; Studio Visit
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <div className="footer__col-title">Connect</div>
            <div className="footer__socials">
              <a
                href={`https://instagram.com/${STUDIO.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-btn"
              >
                <Instagram size={15} />
                <span>Instagram</span>
              </a>
              <a
                href={`https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent(
                  "Hi Kavin & Co., I'd like to enquire about wedding photography."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-btn"
              >
                <MessageCircle size={15} />
                <span>WhatsApp</span>
              </a>
            </div>
            <p className="footer__regions-note">
              Available across {STUDIO.regions.join(' · ')}
            </p>
            <div style={{ marginTop: '0.85rem', borderRadius: 'var(--radius-sm)', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
              <iframe
                title="Kavin & Co. Studio Location"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(STUDIO.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                width="100%"
                height="130"
                style={{ border: 0, display: 'block', filter: 'grayscale(25%) invert(90%) contrast(92%)' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 {STUDIO.name} Fine Art Wedding Stories. All rights reserved.</span>
          <span>Serving {STUDIO.regions.join(' · ')}</span>
        </div>
      </div>
    </footer>
  );
}

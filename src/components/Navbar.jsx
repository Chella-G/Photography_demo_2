import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';
import { STUDIO } from '../data/studioData';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', to: '/', index: '01' },
  { label: 'Stories', to: '/stories', index: '02' },
  { label: 'Services', to: '/services', index: '03' },
  { label: 'About', to: '/about', index: '04' },
  { label: 'Contact', to: '/contact', index: '05' },
];

export default function Navbar({ onOpenAvailability }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <nav className="navbar__nav" aria-label="Primary">
            <ul className="navbar__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                    }
                  >
                    <span className="navbar__index">{item.index}</span>
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            to="/"
            className="navbar__brand"
            onClick={() => setMenuOpen(false)}
          >
            <span className="navbar__logo">{STUDIO.name}</span>
            <span className="navbar__sub">
              <span className="navbar__rule" aria-hidden="true" />
              Fine Art Stories
              <span className="navbar__rule" aria-hidden="true" />
            </span>
          </Link>

          <div className="navbar__actions">
            <button
              type="button"
              className="navbar__cta navbar__desktop-cta"
              onClick={onOpenAvailability}
            >
              <span className="navbar__cta-dot" aria-hidden="true" />
              <Calendar size={14} />
              <span>Check Availability</span>
            </button>

            <button
              type="button"
              className="navbar__toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`}>
        <div className="mobile-drawer__eyebrow">Navigation</div>
        <div className="mobile-drawer__list">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              <span className="mobile-drawer__index">{item.index}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
        <button
          type="button"
          className="btn btn-primary mobile-drawer__cta"
          onClick={() => {
            setMenuOpen(false);
            onOpenAvailability();
          }}
        >
          <Calendar size={16} />
          <span>Check Availability</span>
        </button>
      </div>
    </>
  );
}

import { useEffect, useState } from 'react';
import { Menu, X, MapPin } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';
import { SITE_CONFIG } from '../../data/siteConfig';
import { ActionButton } from '../Button/ActionButton';
import './Navigation.css';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner container">
        <div className="nav-left">
          <a href="#home" className="nav-brand">
            <img src={SITE_CONFIG.brandLogo} alt={SITE_CONFIG.name} className="nav-logo" />
            <span className="nav-brand-name">{SITE_CONFIG.name}</span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="nav-right">
          <span className="nav-location-pill">
            <MapPin size={13} className="text-emerald" />
            <span>{SITE_CONFIG.location}</span>
          </span>

          <ActionButton label="Start a project" href="#contact" variant="primary" />
          <ActionButton label="Selected work" href="#work" variant="secondary" className="nav-sec-btn" />

          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="nav-mobile-drawer">
          <nav className="nav-mobile-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="nav-mobile-actions">
            <ActionButton
              label="Start a project"
              href="#contact"
              variant="primary"
              onClick={() => setMobileOpen(false)}
            />
          </div>
        </div>
      )}
    </header>
  );
}

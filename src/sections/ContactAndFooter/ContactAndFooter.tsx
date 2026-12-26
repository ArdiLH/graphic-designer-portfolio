import { useState } from 'react';
import { Copy, Check, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { FOOTER_COLUMNS } from '../../data/navigation';
import './ContactAndFooter.css';

export function ContactAndFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  return (
    <footer id="contact" className="contact-footer-section">
      {/* Iridescent Discs + Giant "Let's Talk" Marquee (matches 01:33-01:37) */}
      <div className="lets-talk-stage">
        <div className="iridescent-discs" aria-hidden="true">
          <span className="glass-disc d1" />
          <span className="glass-disc d2" />
          <span className="glass-disc d3" />
          <span className="glass-disc d4" />
        </div>

        <div className="lets-talk-marquee" aria-hidden="true">
          <div className="marquee-track">
            <span className="lets-talk-text">Let&apos;s Talk &nbsp; Let&apos;s Talk &nbsp;</span>
            <span className="lets-talk-text">Let&apos;s Talk &nbsp; Let&apos;s Talk &nbsp;</span>
          </div>
        </div>

        <div className="container contact-cta-card gsap-reveal">
          <div className="contact-cta-head">
            <Mail size={22} className="text-emerald" />
            <span>Start a Conversation</span>
          </div>
          <p className="body-lead contact-cta-desc">
            Available for freelance brand identity, editorial, packaging, and digital art direction
            commissions. Based in {SITE_CONFIG.location} — working worldwide.
          </p>
          <div className="contact-cta-actions">
            <a href={`mailto:${SITE_CONFIG.email}`} className="btn-secondary">
              Send an Email
            </a>
            <button type="button" className="btn-primary" onClick={handleCopyEmail}>
              <span>{copied ? 'Email Copied!' : SITE_CONFIG.email}</span>
              <span className="btn-circle" aria-hidden="true">
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 3-Column Footer + Socials & Copyright (matches 01:37-01:39) */}
      <div className="container footer-main">
        <div className="footer-columns">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="footer-col">
              <h4 className="footer-col-title">{col.title}</h4>
              <ul className="footer-col-list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-right-col">
            <div className="footer-brand-row">
              <img src={SITE_CONFIG.brandLogo} alt={SITE_CONFIG.name} className="footer-logo" />
              <div>
                <div className="footer-brand-name">{SITE_CONFIG.name}</div>
                <div className="footer-brand-loc">{SITE_CONFIG.location}</div>
              </div>
            </div>

            <div className="footer-socials">
              {SITE_CONFIG.socials.map((s) => (
                <a key={s.label} href={s.href} className="footer-social-pill" title={s.handle}>
                  {s.label}
                </a>
              ))}
            </div>

            <a href={`mailto:${SITE_CONFIG.email}`} className="footer-email">
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </span>
          <span>Independent Graphic Designer — {SITE_CONFIG.location}</span>
        </div>
      </div>
    </footer>
  );
}

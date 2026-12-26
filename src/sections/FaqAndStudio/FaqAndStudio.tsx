import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { FAQ_ITEMS } from '../../data/services';
import { ActionButton } from '../../components/Button/ActionButton';
import './FaqAndStudio.css';

export function FaqAndStudio() {
  const [openIdx, setOpenIdx] = useState<number | null>(3);

  return (
    <section id="faq" className="section-pad faq-studio-section">
      <div className="container">
        {/* Emblem CTA Block (matches 01:12-01:14) */}
        <div className="emblem-cta-block gsap-reveal">
          <img src={SITE_CONFIG.brandLogo} alt="" className="emblem-cta-icon" />
          <h2 className="display-section">
            Start shaping your visual
            <br />
            identity today
          </h2>
          <p className="body-lead emblem-cta-sub">
            Clear communication, thoughtful systems, and intentional craft from initial brief to
            final delivery.
          </p>
          <div className="emblem-cta-btns">
            <ActionButton label="View Selected Work" href="#work" variant="secondary" />
            <ActionButton label="Start a project" href="#contact" variant="primary" />
          </div>
        </div>

        {/* FAQ Accordion (matches 01:15-01:19) */}
        <div className="faq-block gsap-reveal">
          <h3 className="display-section faq-heading">
            Answers to the most frequently
            <br />
            asked questions
          </h3>

          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>
                  {isOpen && <div className="faq-answer">{item.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Studio Workspace Showcase Mockup (matches 01:20-01:24 All in one place) */}
        <div className="studio-mockup-block gsap-reveal">
          <div className="studio-mockup-glow" aria-hidden="true" />
          <div className="studio-mockup-head">
            <span className="eyebrow-pill">Design System &amp; Craft</span>
            <h3 className="display-section">All in one studio</h3>
            <p className="body-lead studio-mockup-sub">
              Every brand system is organized in clean Figma &amp; print-ready libraries so your
              team can scale effortlessly.
            </p>
          </div>

          <div className="studio-device-frame">
            <img
              src={SITE_CONFIG.aboutImage}
              alt="Studio design system workspace placeholder"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

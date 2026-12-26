import { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { TIMELINE_MILESTONES, EDUCATION_HISTORY } from '../../data/services';
import { ActionButton } from '../../components/Button/ActionButton';
import './AboutTimeline.css';

export function AboutTimeline() {
  const [activeIndex, setActiveIndex] = useState(4);
  const current = TIMELINE_MILESTONES[activeIndex];

  return (
    <section id="about" className="about-section">
      {/* Wavy Ribbon Story Transition */}
      <div className="ribbon-transition">
        <svg className="ribbon-svg" viewBox="0 0 1440 340" fill="none" aria-hidden="true">
          <path
            d="M-40 280 C 260 280, 320 60, 620 120 C 920 180, 980 40, 1480 90"
            stroke="rgba(62,233,138,0.45)"
            strokeWidth="3"
          />
          <path
            d="M-40 300 C 280 290, 340 85, 640 145 C 940 205, 1000 65, 1480 115"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.5"
          />
        </svg>
        <div className="ribbon-text-overlay gsap-reveal">
          <h2 className="display-section">Profil &amp; Pengalaman</h2>
          <p className="body-lead">Perjalanan karier, pendidikan, dan keahlian software.</p>
        </div>
      </div>

      {/* Designer Intro + Interactive Perspective Timeline */}
      <div className="container about-timeline-grid gsap-reveal">
        <div className="about-left">
          <div className="about-profile-row">
            <img
              src={SITE_CONFIG.profileImage}
              alt={`${SITE_CONFIG.name} portrait`}
              className="about-avatar"
              loading="lazy"
            />
            <div>
              <span className="eyebrow-pill">
                <span className="dot" />
                {SITE_CONFIG.name}
              </span>
              <h3 className="about-role">
                {SITE_CONFIG.profession} — {SITE_CONFIG.location}
              </h3>
            </div>
          </div>

          <p className="body-lead about-bio">{SITE_CONFIG.description}</p>

          {/* Software & Tools */}
          <div className="about-tools-wrap">
            <span className="about-sub-label">Software &amp; Tools</span>
            <div className="about-tools-list">
              {SITE_CONFIG.tools.map((tool) => (
                <span key={tool} className="about-tool-pill">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Active Experience Card */}
          <div className="timeline-active-card">
            <div className="timeline-active-year">{current.year}</div>
            <div className="timeline-active-label">{current.label}</div>
            <p className="body-sm">{current.detail}</p>
          </div>

          <div className="about-actions">
            <ActionButton label="Hubungi Saya" href="#contact" variant="primary" />
          </div>
        </div>

        {/* Interactive Perspective Grid Timeline + Education */}
        <div className="about-right">
          <div className="perspective-grid-stage">
            <div className="perspective-floor" aria-hidden="true" />
            <div className="timeline-nodes">
              {TIMELINE_MILESTONES.map((m, idx) => {
                const isActive = idx === activeIndex;
                const heightPx = 46 + idx * 30;
                return (
                  <button
                    key={m.year}
                    type="button"
                    className={`timeline-node-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span className="node-stem" style={{ height: `${heightPx}px` }}>
                      <span className="node-orb" />
                    </span>
                    <span className="node-year">{m.year}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Education Card Grid */}
          <div className="education-panel">
            <div className="education-panel-head">
              <GraduationCap size={16} className="text-emerald" />
              <span>Pendidikan</span>
            </div>
            <div className="education-list">
              {EDUCATION_HISTORY.map((edu) => (
                <div key={edu.school} className="education-row">
                  <div>
                    <div className="education-school">{edu.school}</div>
                    <div className="education-detail">{edu.detail}</div>
                  </div>
                  <span className="education-period">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

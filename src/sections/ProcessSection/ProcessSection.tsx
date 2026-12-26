import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROCESS_STEPS } from '../../data/services';
import './ProcessSection.css';

export function ProcessSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PROCESS_STEPS[activeIdx];

  return (
    <section id="process" className="section-pad process-section">
      <div className="container">
        <div className="process-header gsap-reveal">
          <h2 className="display-section">How does it work?</h2>
          <p className="body-lead process-sub">
            A structured three-phase pathway from initial discovery to final visual system.
          </p>
        </div>

        {/* Glowing Emerald Wave Stage (matches 00:18-00:25) */}
        <div className="process-stage gsap-reveal">
          <div className="process-wave-bg" aria-hidden="true" />

          <div className="process-cards-stack">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                className="process-showcase-card"
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="process-card-top">
                  <span className="eyebrow-pill">
                    <span className="dot" />
                    {current.cardBadge}
                  </span>
                  <span className="process-card-step">{current.step}</span>
                </div>
                <div className="process-card-title">{current.cardTitle}</div>
                <div className="process-card-metric">{current.cardMetric}</div>
                <div className="process-card-bars" aria-hidden="true">
                  <span style={{ width: activeIdx === 0 ? '45%' : activeIdx === 1 ? '75%' : '100%' }} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Interactive 3-Step Tabs (matches 00:19-00:25 bottom step selector) */}
        <div className="process-tabs">
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.step}
                type="button"
                className={`process-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="process-tab-label">{item.step}</span>
                <span className="process-tab-title">{item.title}</span>
                <span className="process-tab-desc">{item.description}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

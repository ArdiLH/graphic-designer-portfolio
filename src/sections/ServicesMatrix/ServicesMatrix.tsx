import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SERVICE_TIERS } from '../../data/services';
import { ActionButton } from '../../components/Button/ActionButton';
import './ServicesMatrix.css';

export function ServicesMatrix() {
  const [activeTierId, setActiveTierId] = useState(SERVICE_TIERS[0].id);
  const [expanded, setExpanded] = useState(false);

  const activeTier = SERVICE_TIERS.find((t) => t.id === activeTierId) ?? SERVICE_TIERS[0];

  return (
    <section id="services" className="section-pad services-section">
      <div className="container">
        <div className="services-header gsap-reveal">
          <h2 className="display-section">Creative Services &amp; Scope</h2>
          <p className="body-lead services-sub">{activeTier.summary}</p>

          {/* Pill Tabs (matches 00:30-00:35 Copper/Bronze/Silver/Gold/Diamond tabs) */}
          <div className="services-tabs" role="tablist" aria-label="Service disciplines">
            {SERVICE_TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                role="tab"
                aria-selected={tier.id === activeTierId}
                className={`service-tab-pill ${tier.id === activeTierId ? 'is-active' : ''}`}
                onClick={() => setActiveTierId(tier.id)}
              >
                {tier.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4-Column Glassmorphic Scope Matrix */}
        <div className="services-matrix-grid gsap-stagger-group">
          {activeTier.columns.map((col, idx) => (
            <div
              key={col.name}
              className={`service-col-card gsap-stagger-item interactive-card ${
                idx === 2 ? 'is-highlighted' : ''
              }`}
            >
              <div className="service-col-top">
                <span className="service-col-scope">{col.scope}</span>
                <h3 className="service-col-name">{col.name}</h3>
                <div className="service-col-cta">
                  <ActionButton label={`Est. ${col.timeline}`} href="#contact" variant="secondary" />
                </div>
              </div>

              <div className="service-col-rows">
                {col.metrics.map((m) => (
                  <div key={m.label} className="service-row">
                    <span className="service-row-label">{m.label}</span>
                    <span className="service-row-val">{m.value}</span>
                  </div>
                ))}

                {expanded &&
                  col.extraMetrics.map((m) => (
                    <div key={m.label} className="service-row is-extra">
                      <span className="service-row-label">{m.label}</span>
                      <span className="service-row-val">{m.value}</span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>

        <div className="services-more-wrap">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setExpanded((prev) => !prev)}
          >
            <span>{expanded ? 'Show less details' : 'See more details'}</span>
            {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        </div>
      </div>
    </section>
  );
}

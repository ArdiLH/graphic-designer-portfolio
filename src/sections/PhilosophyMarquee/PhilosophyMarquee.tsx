import { SITE_CONFIG } from '../../data/siteConfig';
import { ActionButton } from '../../components/Button/ActionButton';
import './PhilosophyMarquee.css';

export function PhilosophyMarquee() {
  return (
    <section className="philosophy-section">
      {/* Giant Horizontal Marquee (matches 00:10-00:13) */}
      <div className="giant-marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          <span className="display-marquee">
            <span className="text-emerald">Visual Identity</span> for bold brands &amp;{' '}
            <span className="text-emerald">Art Direction</span> for modern culture •&nbsp;
          </span>
          <span className="display-marquee">
            <span className="text-emerald">Visual Identity</span> for bold brands &amp;{' '}
            <span className="text-emerald">Art Direction</span> for modern culture •&nbsp;
          </span>
        </div>
      </div>

      {/* Split Core Visual + Philosophy (matches 00:11-00:14) */}
      <div className="container split-philosophy gsap-reveal">
        <div className="split-left-core">
          <div className="core-orb-glow" aria-hidden="true" />
          <svg className="core-constellation" viewBox="0 0 360 360" fill="none" aria-hidden="true">
            <polygon
              points="180,35 305,108 305,252 180,325 55,252 55,108"
              stroke="rgba(62,233,138,0.28)"
              strokeWidth="1"
            />
            <polygon
              points="180,78 268,129 268,231 180,282 92,231 92,129"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
            />
            <line x1="180" y1="35" x2="180" y2="325" stroke="rgba(62,233,138,0.15)" />
            <line x1="55" y1="108" x2="305" y2="252" stroke="rgba(62,233,138,0.15)" />
            <line x1="305" y1="108" x2="55" y2="252" stroke="rgba(62,233,138,0.15)" />
          </svg>
          <div className="core-title">
            Visual Clarity
            <br />
            Meaningful Craft
          </div>
        </div>

        <div className="split-right-copy">
          <span className="eyebrow-pill">What I Do</span>
          <h3 className="display-section split-heading">
            Design systems built to endure across print and digital.
          </h3>
          <p className="body-lead">
            Whether launching a new brand from scratch or refining an established visual language,
            I combine Swiss typographic rigor with expressive art direction to make ideas
            unmistakable.
          </p>
        </div>
      </div>

      {/* Discipline Ticker Bar (matches 00:11-00:14 bottom ticker) */}
      <div className="discipline-ticker-wrap">
        <div className="marquee-track">
          {[...SITE_CONFIG.disciplines, ...SITE_CONFIG.disciplines].map((d, idx) => (
            <span key={`${d}-${idx}`} className="ticker-pill">
              <span className="ticker-dot" />
              {d}
            </span>
          ))}
        </div>
      </div>

      {/* Stacked Repeating Typography + Helix Wave (matches 00:15-00:17) */}
      <div className="container stacked-cta-block gsap-reveal">
        <div className="stacked-cta-left">
          <h3 className="display-section">
            Ready to elevate your visual presence? Let&apos;s build something iconic.
          </h3>
          <div className="stacked-cta-btns">
            <ActionButton label="Start a project" href="#contact" variant="primary" />
            <ActionButton label="View work" href="#work" variant="secondary" />
          </div>
        </div>

        <div className="stacked-cta-right" aria-hidden="true">
          <div className="helix-glow" />
          <div className="stacked-lines">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={`stacked-line ${i % 2 === 0 ? 'is-green' : 'is-white'}`}>
                Create impact
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

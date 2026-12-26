import { useState } from 'react';
import { Star, X } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { TESTIMONIALS, JOURNAL_EXPERIMENTS } from '../../data/services';
import { ActionButton } from '../../components/Button/ActionButton';
import './TestimonialsAndJournal.css';

export function TestimonialsAndJournal() {
  const [activeArticle, setActiveArticle] = useState<(typeof JOURNAL_EXPERIMENTS)[0] | null>(
    null
  );

  return (
    <section id="journal" className="testimonials-journal-section">
      {/* Testimonials (matches 01:25-01:27) */}
      <div className="container testimonials-block gsap-reveal">
        <div className="testimonials-top">
          <h2 className="display-section">
            Here you can find
            <br />
            client reflections
          </h2>
          <div className="rating-pill">
            <span className="rating-stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} fill="#3EE98A" stroke="#3EE98A" />
              ))}
            </span>
            <span className="rating-text">5.0 / 5.0 Client Satisfaction</span>
          </div>
        </div>

        <div className="testimonials-grid gsap-stagger-group">
          {TESTIMONIALS.map((t) => (
            <div key={t.author} className="testimonial-card gsap-stagger-item">
              <div className="testimonial-head">
                <div>
                  <div className="testimonial-author">{t.author}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
                <div className="testimonial-stars">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={12} fill="#3EE98A" stroke="#3EE98A" />
                  ))}
                </div>
              </div>
              <p className="body-sm testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
            </div>
          ))}
        </div>
      </div>

      {/* Concentric Pulsing Radial CTA (matches 01:28-01:30) */}
      <div className="radial-cta-block gsap-reveal">
        <div className="radial-rings" aria-hidden="true">
          <span className="r-ring r1" />
          <span className="r-ring r2" />
          <span className="r-ring r3" />
        </div>
        <div className="radial-cta-inner">
          <img src={SITE_CONFIG.brandLogo} alt="" className="radial-logo" />
          <h3 className="display-section">Collaborate with me</h3>
          <div className="radial-btns">
            <ActionButton label="View Work" href="#work" variant="secondary" />
            <ActionButton label="Start a project" href="#contact" variant="primary" />
          </div>
        </div>
      </div>

      {/* Creative Experiments / Journal (matches 01:31-01:32) */}
      <div className="container journal-block gsap-reveal">
        <div className="journal-top">
          <div>
            <h3 className="display-section">Creative Experiments</h3>
            <p className="body-lead">Latest typography, packaging, and visual system studies.</p>
          </div>
          <ActionButton label="Explore all work" href="#work" variant="secondary" />
        </div>

        <div className="journal-grid gsap-stagger-group">
          {JOURNAL_EXPERIMENTS.map((item) => (
            <article key={item.id} className="journal-card gsap-stagger-item interactive-card">
              <div className="journal-thumb">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
              <div className="journal-body">
                <span className="journal-tag">{item.tag}</span>
                <h4 className="journal-title">{item.title}</h4>
                <p className="body-sm journal-excerpt">{item.excerpt}</p>
                <button
                  type="button"
                  className="journal-read-btn"
                  onClick={() => setActiveArticle(item)}
                >
                  Read more
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeArticle && (
        <div className="journal-modal-backdrop" onClick={() => setActiveArticle(null)}>
          <div className="journal-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="journal-modal-close"
              aria-label="Close article"
              onClick={() => setActiveArticle(null)}
            >
              <X size={18} />
            </button>
            <img src={activeArticle.image} alt={activeArticle.title} className="journal-modal-img" />
            <div className="journal-modal-body">
              <span className="journal-tag">{activeArticle.tag}</span>
              <h3>{activeArticle.title}</h3>
              <p className="body-lead">{activeArticle.excerpt}</p>
              <p className="body-sm" style={{ marginTop: 12 }}>
                This is a dummy editorial note. Replace with your own design essays, process
                breakdowns, or Behance/Medium links.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

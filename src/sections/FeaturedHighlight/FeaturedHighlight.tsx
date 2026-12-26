import { PROJECTS } from '../../data/projects';
import './FeaturedHighlight.css';

export function FeaturedHighlight() {
  const featured = PROJECTS[8]; // Packaging Design

  return (
    <section className="section-pad featured-highlight-section">
      <div className="featured-bg-text" aria-hidden="true">
        Selected <span className="text-outline">Spotlight</span>
      </div>

      <div className="container featured-card-wrap gsap-reveal">
        <div className="featured-tilt-card interactive-card">
          <div className="featured-card-header">
            <span className="eyebrow-pill">
              <span className="dot" />
              Karya Pilihan {featured.index}
            </span>
            <span className="featured-year">{featured.year}</span>
          </div>

          <div className="featured-card-body">
            <div className="featured-label">ARDI LUKMANUL HAKIM</div>
            <div className="featured-title">{featured.title}</div>
            <div className="featured-cat">{featured.category}</div>
          </div>

          <div className="featured-ring" aria-hidden="true">
            <span>{featured.index}</span>
          </div>
        </div>

        <p className="body-sm featured-caption">
          Setiap karya dirancang dengan ketelitian komposisi, kesiapan teknis cetak maupun digital,
          dan ketepatan waktu pengerjaan.
        </p>
      </div>
    </section>
  );
}

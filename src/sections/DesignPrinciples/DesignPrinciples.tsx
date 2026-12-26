import { Compass, Layers, Sparkles, Maximize2 } from 'lucide-react';
import './DesignPrinciples.css';

const PRINCIPLES = [
  {
    icon: Compass,
    title: 'Strategic Clarity',
    desc: 'Every visual decision is anchored in brand positioning—removing visual noise so the core message lands immediately.',
  },
  {
    icon: Sparkles,
    title: 'Crafted Typography',
    desc: 'From custom wordmarks to Swiss editorial grids, type is treated as the primary architectural material.',
  },
  {
    icon: Layers,
    title: 'Modular Systems',
    desc: 'Identities are engineered to scale seamlessly across packaging, print publications, social media, and digital interfaces.',
  },
  {
    icon: Maximize2,
    title: 'Timeless Restraint',
    desc: 'Avoiding fleeting decorative trends in favor of high-contrast composition, tactile materiality, and lasting form.',
  },
];

export function DesignPrinciples() {
  return (
    <section className="section-pad principles-section">
      <div className="container">
        <div className="principles-header gsap-reveal">
          <h2 className="display-section">
            Why work with
            <br />
            an independent designer?
          </h2>
        </div>

        <div className="principles-bento gsap-stagger-group">
          {PRINCIPLES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="principle-card gsap-stagger-item interactive-card">
                <div className="principle-visual" aria-hidden="true">
                  <div className="principle-glow" />
                  <div className="principle-icon-ring">
                    <Icon size={26} className="text-emerald" />
                  </div>
                </div>
                <h3 className="principle-title">{item.title}</h3>
                <p className="body-sm principle-desc">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

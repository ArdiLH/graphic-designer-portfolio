import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS, ProjectItem } from '../../data/projects';
import './SelectedWork.css';

const FILTERS: { id: 'all' | 'social' | 'packaging' | 'illustration'; label: string }[] = [
  { id: 'all', label: 'Semua Karya (10)' },
  { id: 'social', label: 'Social Media' },
  { id: 'packaging', label: 'Packaging & Print' },
  { id: 'illustration', label: 'Illustration & Apparel' },
];

export function SelectedWork() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [filter, setFilter] = useState<'all' | 'social' | 'packaging' | 'illustration'>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === filter);

  return (
    <section id="work" className="section-pad work-section">
      <div className="container">
        <div className="work-header gsap-reveal">
          <span className="eyebrow-pill">
            <span className="dot" />
            Portfolio Archive (2020–2026)
          </span>
          <h2 className="display-section work-title">Selected Work</h2>
          <p className="body-lead work-sub">
            Kumpulan hasil karya desain grafis oleh Ardi Lukmanul Hakim — mencakup Social Media,
            Marketplace &amp; Banner Cetak, Packaging, Sport, Ilustrasi, hingga Streetwear.
          </p>

          <div className="work-filter-bar" role="tablist" aria-label="Filter karya portfolio">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                className={`work-filter-pill ${filter === f.id ? 'is-active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Staggered Showcase Grid */}
        <div className="work-grid gsap-stagger-group">
          {visibleProjects.map((project, idx) => (
            <article
              key={project.id}
              className={`work-card gsap-stagger-item interactive-card ${
                idx % 2 === 1 ? 'is-offset' : ''
              }`}
              onClick={() => setSelectedProject(project)}
            >
              <div className="work-card-bg-index" aria-hidden="true">
                {project.index}
              </div>

              <div className="work-card-media">
                <img
                  src={project.coverImage}
                  alt={`${project.title} — ${project.category}`}
                  loading="lazy"
                />
              </div>

              <div className="work-card-body">
                <div className="work-card-meta">
                  <span className="work-badge">{project.category}</span>
                  <span className="work-year">{project.year}</span>
                </div>

                <h3 className="work-card-title">{project.title}</h3>
                <p className="work-card-desc">{project.shortDescription}</p>

                <button type="button" className="work-learn-btn">
                  <span>LIHAT DETAIL</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="project-modal-close"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} />
              </button>

              <div className="project-modal-image">
                <img src={selectedProject.coverImage} alt={selectedProject.title} />
              </div>

              <div className="project-modal-content">
                <div className="work-card-meta">
                  <span className="work-badge">{selectedProject.category}</span>
                  <span className="work-year">{selectedProject.year}</span>
                </div>

                <h3 className="project-modal-title">{selectedProject.title}</h3>
                <p className="project-modal-client">{selectedProject.clientType}</p>
                <p className="body-lead project-modal-desc">{selectedProject.fullDescription}</p>

                <div className="project-modal-deliverables">
                  <span className="deliverables-label">Cakupan Karya</span>
                  <div className="deliverables-tags">
                    {selectedProject.deliverables.map((d) => (
                      <span key={d} className="deliverable-tag">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

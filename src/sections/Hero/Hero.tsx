import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Layers, Compass, PenTool, ArrowDown } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { ActionButton } from '../../components/Button/ActionButton';
import './Hero.css';

const FLOATING_GLYPHS = [
  { text: 'Aa', top: '26%', left: '14%', rotate: -14, delay: 0 },
  { text: '16:10', top: '62%', left: '18%', rotate: 12, delay: 0.4 },
  { text: 'Grid', top: '32%', right: '16%', rotate: 16, delay: 0.2 },
  { text: '01/08', top: '66%', right: '14%', rotate: -10, delay: 0.6 },
  { text: '±0.03em', top: '44%', left: '8%', rotate: 8, delay: 0.8 },
  { text: 'CMYK', top: '48%', right: '9%', rotate: -18, delay: 0.3 },
];

export function Hero() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 24;
      const ny = (e.clientY / window.innerHeight - 0.5) * 24;
      setOffset({ x: nx, y: ny });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <section id="home" className="hero-section">
      {/* Emerald Aurora Background Glow */}
      <div
        className="hero-aurora"
        style={{
          transform: `translate3d(${offset.x * 0.6}px, ${offset.y * 0.6}px, 0)`,
        }}
        aria-hidden="true"
      />

      {/* Floating Typographic Glyphs (matches floating math/symbols in reference 00:02-00:04) */}
      <div className="hero-glyphs" aria-hidden="true">
        {FLOATING_GLYPHS.map((g, i) => (
          <span
            key={g.text}
            className="hero-glyph"
            style={{
              top: g.top,
              left: g.left,
              right: g.right,
              transform: `translate3d(${offset.x * (0.25 + i * 0.08)}px, ${
                offset.y * (0.25 + i * 0.08)
              }px, 0) rotate(${g.rotate}deg)`,
            }}
          >
            {g.text}
          </span>
        ))}
      </div>

      <div className="container hero-content">
        <motion.div
          className="eyebrow-pill"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <span>{SITE_CONFIG.profession}</span>
          <span className="dot" />
          <span className="text-emerald">{SITE_CONFIG.location}</span>
        </motion.div>

        <motion.h1
          className="display-hero hero-title"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <span>{SITE_CONFIG.headlineTop}</span>
          <br />
          <span>{SITE_CONFIG.headlineBottom}</span>
        </motion.h1>

        <motion.p
          className="body-lead hero-desc"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
        >
          {SITE_CONFIG.description}
        </motion.p>

        {/* 4 Micro Capability Badges (matches 00:03 sub-badges under headline) */}
        <motion.div
          className="hero-micro-badges"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <span>
            <Sparkles size={13} className="text-emerald" /> Brand Identity
          </span>
          <span>
            <Layers size={13} className="text-emerald" /> Visual Systems
          </span>
          <span>
            <PenTool size={13} className="text-emerald" /> Editorial & Print
          </span>
          <span>
            <Compass size={13} className="text-emerald" /> Art Direction
          </span>
        </motion.div>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <ActionButton label="Explore Selected Work" href="#work" variant="primary" />
          <ActionButton label="About Me" href="#about" variant="secondary" />
        </motion.div>
      </div>

      {/* Bottom Edge Bar (matches 00:03-00:04 Follow us + Scroll to explore) */}
      <div className="container hero-bottom-bar">
        <div className="hero-socials">
          <span className="hero-social-label">Follow me</span>
          <div className="hero-social-pills">
            {SITE_CONFIG.socials.slice(0, 4).map((s) => (
              <a key={s.label} href={s.href} className="hero-social-dot" title={s.label}>
                {s.label.slice(0, 2).toUpperCase()}
              </a>
            ))}
          </div>
        </div>

        <a href="#metrics" className="hero-scroll-hint">
          <span>Scroll to explore</span>
          <ArrowDown size={14} className="text-emerald" />
        </a>
      </div>
    </section>
  );
}

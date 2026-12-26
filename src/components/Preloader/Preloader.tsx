import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SITE_CONFIG } from '../../data/siteConfig';
import './Preloader.css';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setDone(true);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1150;

    let rafId = 0;
    const step = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setProgress(Math.round(eased * 100));

      if (elapsed < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          setDone(true);
          onComplete();
        }, 220);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } }}
          aria-label="Loading portfolio"
        >
          <div className="preloader-aurora" aria-hidden="true" />

          <div className="preloader-top">
            <img src={SITE_CONFIG.brandLogo} alt="" className="preloader-emblem" />
          </div>

          <div className="preloader-center">
            <div className="preloader-brand">{SITE_CONFIG.name}</div>
            <div className="preloader-bar-wrap">
              <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="preloader-pct">{progress}%</div>
          </div>

          <div className="preloader-bottom">
            <span className="preloader-hint">Scroll to explore</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

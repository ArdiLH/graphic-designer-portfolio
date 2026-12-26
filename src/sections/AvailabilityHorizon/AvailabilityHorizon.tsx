import { useEffect, useState } from 'react';
import { ActionButton } from '../../components/Button/ActionButton';
import './AvailabilityHorizon.css';

export function AvailabilityHorizon() {
  const [timeStr, setTimeStr] = useState('08:30:00');

  useEffect(() => {
    const update = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setTimeStr(formatted);
      } catch {
        setTimeStr('09:00:00');
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="horizon-section">
      {/* Subtle shooting stars / meteors (matches 00:46-00:48) */}
      <div className="horizon-meteors" aria-hidden="true">
        <span className="meteor m1" />
        <span className="meteor m2" />
      </div>

      {/* Curved Planet Horizon with Emerald Rim Glow */}
      <div className="horizon-arc" aria-hidden="true" />

      <div className="container horizon-content gsap-reveal">
        <span className="eyebrow-pill">
          <span className="dot" />
          Studio Availability — Indonesia (WIB)
        </span>

        <h2 className="display-section horizon-title">
          Booking select brand &amp; editorial
          <br />
          commissions for 2026
        </h2>

        <div className="horizon-clock-wrap">
          <div className="horizon-clock-label">LOCAL STUDIO TIME (JAKARTA / WIB)</div>
          <div className="horizon-clock">{timeStr}</div>
        </div>

        <div className="horizon-actions">
          <ActionButton label="Book a consultation" href="#contact" variant="secondary" />
          <ActionButton label="Start a project" href="#contact" variant="primary" />
        </div>
      </div>
    </section>
  );
}

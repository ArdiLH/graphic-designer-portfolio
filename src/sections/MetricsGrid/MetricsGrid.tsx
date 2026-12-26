import { useRef, useState } from 'react';
import './MetricsGrid.css';

const METRICS = [
  { value: '6+ Thn', label: 'Pengalaman Desain Grafis (2020–2026)' },
  { value: '5', label: 'Perusahaan & Industri Berbeda' },
  { value: '7', label: 'Software Kreatif & 3D Dikuasai' },
  { value: '10', label: 'Kategori Karya Portfolio Pilihan' },
];

export function MetricsGrid() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: -500, y: -500 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = gridRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section id="metrics" className="section-pad metrics-section">
      <div className="container">
        <div className="metrics-header gsap-reveal">
          <h2 className="display-section">
            Kreatif, teliti, dan adaptif
            <br />
            di berbagai kebutuhan visual.
          </h2>
          <p className="body-lead metrics-sub">
            Berpengalaman menangani desain untuk percetakan digital, ritel, tekstil, kosmetik,
            hingga industri marine dengan hasil rapi dan tepat waktu.
          </p>
        </div>

        <div
          ref={gridRef}
          className="metrics-grid gsap-stagger-group"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setCoords({ x: -500, y: -500 })}
          style={
            {
              '--mx': `${coords.x}px`,
              '--my': `${coords.y}px`,
            } as React.CSSProperties
          }
        >
          <div className="metrics-grid-glow" aria-hidden="true" />
          {METRICS.map((m) => (
            <div key={m.value} className="metric-cell gsap-stagger-item">
              <div className="metric-value">{m.value}</div>
              <div className="metric-label">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect, useRef } from 'react';
import './Metrics.css';
import { ArrowTrendingUp } from '../assets/svg/icons';

const METRIC_ITEMS = [
  { target: 99.9, label: 'SERVICE SLA', suffix: '%' },
  { target: 85, label: 'PROCESSING GAIN', suffix: '% faster' },
  { target: 12, targetDisplay: '12M+', label: 'COMPUTED EVENTS DAILY', suffix: '' },
  { target: 150, targetDisplay: '150+', label: 'CLOUD PLUGINS', suffix: '' },
];

export default function Metrics() {
  const [counts, setCounts] = useState(METRIC_ITEMS.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          METRIC_ITEMS.forEach((item, idx) => {
            let start = 0;
            const end = item.target;
            const duration = 2000;
            const increment = end / (duration / 16);
            
            const timer = setInterval(() => {
              start += increment;
              if (start >= end) {
                start = end;
                clearInterval(timer);
              }
              setCounts((prev) => {
                const next = [...prev];
                next[idx] = start;
                return next;
              });
            }, 16);
          });
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section className="metrics-section" ref={containerRef} aria-labelledby="metrics-heading">
      <div className="container">
        <h2 id="metrics-heading" className="sr-only">Performance metrics</h2>
        <div className="metrics-grid">
          {METRIC_ITEMS.map((item, idx) => (
            <div key={idx} className="metric-card">
              {/* Sparkline background */}
              <div className="metric-sparkline-bg" aria-hidden="true">
                <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="spark-svg">
                  <path d="M0 25 Q20 10, 40 20 T80 5 T100 15" fill="none" stroke="rgba(255, 200, 1, 0.08)" strokeWidth="1.5" />
                </svg>
              </div>

              <span className="metric-label font-mono">
                {idx === 0 && <ArrowTrendingUp size={14} style={{ display: 'inline', marginRight: '4px' }} />}
                {item.label}
              </span>
              
              <span className="metric-number font-mono">
                {item.targetDisplay 
                  ? (counts[idx] >= item.target ? item.targetDisplay : Math.floor(counts[idx])) 
                  : (idx === 0 ? counts[idx].toFixed(1) : Math.floor(counts[idx]))}
                {item.suffix}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

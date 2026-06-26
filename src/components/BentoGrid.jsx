import { ICON_MAP } from '../assets/svg/icons';
import './BentoGrid.css';

export default function BentoGrid({ features, activeIndex, onSetActive }) {
  
  // Custom interactive animations per bento index
  const renderVisual = (index) => {
    switch (index) {
      case 0: // Smart Automation - Workflow Node Visualizer
        return (
          <div className="bento-visual workflow-nodes">
            <div className="wf-node first animate-pulse">Trig</div>
            <div className="wf-connector-line">
              <span className="wf-pulse-dot" />
            </div>
            <div className="wf-node mid">Model</div>
            <div className="wf-connector-line">
              <span className="wf-pulse-dot delayed" />
            </div>
            <div className="wf-node last">Sync</div>
          </div>
        );
      case 1: // Deploy Anywhere - Concentric Wireframe Orbit
        return (
          <div className="bento-visual deploy-globe">
            <div className="orbit-ring r1">
              <div className="orbit-satellite s1" />
            </div>
            <div className="orbit-ring r2">
              <div className="orbit-satellite s2" />
            </div>
            <div className="globe-core">⬡</div>
          </div>
        );
      case 2: // Realtime Analytics - Live SVG Sparkline Chart
        return (
          <div className="bento-visual live-sparkline">
            <svg viewBox="0 0 100 40" className="sparkline-svg">
              <path
                d="M0 35 Q15 20, 30 25 T60 10 T90 28 L100 5 L100 40 L0 40 Z"
                className="sparkline-fill"
              />
              <path
                d="M0 35 Q15 20, 30 25 T60 10 T90 28 L100 5"
                className="sparkline-path"
              />
              <circle cx="100" cy="5" r="2.5" className="sparkline-indicator" />
            </svg>
          </div>
        );
      case 3: // Data Transform - Streaming Pipeline Flow
        return (
          <div className="bento-visual stream-pipeline">
            <div className="pipe-line p-top">
              <span className="stream-packet" style={{ animationDelay: '0s' }} />
              <span className="stream-packet" style={{ animationDelay: '1.2s' }} />
            </div>
            <div className="pipe-line p-bottom">
              <span className="stream-packet opposite" style={{ animationDelay: '0.6s' }} />
              <span className="stream-packet opposite" style={{ animationDelay: '1.8s' }} />
            </div>
          </div>
        );
      case 4: // Connect Tools - Hub and Spoke Linked Nodes
        return (
          <div className="bento-visual hub-spoke">
            <div className="hub-center">⚡</div>
            <div className="spoke-node n-left">▲</div>
            <div className="spoke-node n-right">◆</div>
            <div className="spoke-node n-top">●</div>
            <div className="spoke-node n-bottom">■</div>
          </div>
        );
      case 5: // Growth Insights - Predictive ML Graph Bars
        return (
          <div className="bento-visual growth-bars">
            <div className="bar b1" style={{ height: '30%' }} />
            <div className="bar b2" style={{ height: '45%' }} />
            <div className="bar b3" style={{ height: '60%' }} />
            <div className="bar b4" style={{ height: '75%' }} />
            <div className="bar b5 predictive" style={{ height: '90%' }} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bento-grid">
      {features.map((feature, index) => {
        const IconComponent = ICON_MAP[feature.icon];
        const isActive = activeIndex === index;

        return (
          <article
            key={feature.id}
            className={`bento-card bento-card--${index} ${isActive ? 'bento-card--active' : ''}`}
            onMouseEnter={() => onSetActive(index)}
            onFocus={() => onSetActive(index)}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
              e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
            }}
            tabIndex={0}
            role="button"
            aria-label={`Feature: ${feature.title}`}
          >
            {/* Visualizer Panel */}
            <div className="bento-card__visualizer">
              {renderVisual(index)}
            </div>

            {/* Content Details */}
            <div className="bento-card__content">
              <div className="bento-card__header">
                <div className="bento-card__icon">
                  {IconComponent && <IconComponent size={20} />}
                </div>
                <h3 className="bento-card__title">{feature.title}</h3>
              </div>
              <p className="bento-card__description">{feature.description}</p>
            </div>
            
            {/* Mouse reactive backdrop glow */}
            <div className="bento-card__glow" aria-hidden="true" />
          </article>
        );
      })}
    </div>
  );
}


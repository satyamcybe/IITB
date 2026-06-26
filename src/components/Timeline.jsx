import { useState, useEffect, useRef } from 'react';
import './Timeline.css';
import { ArrowPath, Cog8Tooth, ChartPie, Cube16Solid, ArrowTrendingUp } from '../assets/svg/icons';

const TIMELINE_STEPS = [
  {
    phase: '01',
    title: 'Collect Data',
    desc: 'Ingest raw logs, JSON streams, database events, or webhook data instantly with no schema mapping required.',
    icon: ArrowPath,
    illustration: 'collect'
  },
  {
    phase: '02',
    title: 'Pipeline Builds',
    desc: 'Vectra compiles visual pipeline nodes automatically, optimizing processing graphs for low-latency serialization.',
    icon: Cog8Tooth,
    illustration: 'transform'
  },
  {
    phase: '03',
    title: 'Automation Runs',
    desc: 'Intelligent AI agents handle data normalization, repair typecast mismatches, and filter outliers automatically.',
    icon: ArrowTrendingUp,
    illustration: 'automate'
  },
  {
    phase: '04',
    title: 'Charts Populate',
    desc: 'Telemetry analytics update instantly, rendering live query updates, SLAs, and performance graphs.',
    icon: ChartPie,
    illustration: 'analyze'
  },
  {
    phase: '05',
    title: 'Deployment Complete',
    desc: 'Push cleaned, production-ready schemas into Snowflake, BigQuery, Postgres, or dispatch downstream webhooks.',
    icon: Cube16Solid,
    illustration: 'deploy'
  },
];

export default function Timeline() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate how far down the section the viewport is
      const startOffset = windowHeight / 2;
      const totalHeight = rect.height;
      const progressY = -rect.top + startOffset;
      
      let percentage = Math.max(0, Math.min(100, (progressY / totalHeight) * 100));
      setScrollProgress(percentage);

      // Map progress percentage to active timeline card
      const stepPct = 100 / TIMELINE_STEPS.length;
      const currentActive = Math.min(
        TIMELINE_STEPS.length - 1,
        Math.floor(percentage / stepPct)
      );
      setActiveStep(currentActive);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderIllustration = (type) => {
    switch (type) {
      case 'collect':
        return (
          <div className="step-illustration collect-ill">
            <span className="ill-pulse-dot" />
            <div className="ill-flow-stream">
              <span className="ill-flow-packet" />
              <span className="ill-flow-packet delayed" />
            </div>
            <div className="ill-box font-mono">Kafka_In</div>
          </div>
        );
      case 'transform':
        return (
          <div className="step-illustration transform-ill">
            <div className="ill-cog-rotate"><Cog8Tooth size={24} /></div>
            <div className="ill-box font-mono">Map_JSON</div>
          </div>
        );
      case 'automate':
        return (
          <div className="step-illustration automate-ill">
            <div className="ill-agent-pill font-mono">Agent_Active</div>
            <div className="ill-agent-alert">Auto-Resolved fields</div>
          </div>
        );
      case 'analyze':
        return (
          <div className="step-illustration analyze-ill">
            <div className="ill-bar b-1" style={{ height: '30%' }} />
            <div className="ill-bar b-2" style={{ height: '70%' }} />
            <div className="ill-bar b-3" style={{ height: '90%' }} />
          </div>
        );
      case 'deploy':
        return (
          <div className="step-illustration deploy-ill">
            <div className="ill-target-node">DB Warehouse</div>
            <div className="ill-success-badge">100% Syncd</div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="timeline-section" id="timeline" ref={containerRef} aria-labelledby="timeline-heading">
      <div className="container">
        <div className="timeline-header">
          <p className="eyebrow">Interactive Lifecycle</p>
          <h2 id="timeline-heading" className="timeline-title">How Vectra Orchestrates Data</h2>
          <p className="timeline-subtitle">Watch the step-by-step pipeline run autonomously from ingestion to warehouses.</p>
        </div>

        <div className="timeline-track-container">
          {/* Scroll-driven height line */}
          <div className="timeline-line-glow" style={{ height: `${scrollProgress}%` }} />
          {/* Faded track backing */}
          <div className="timeline-line-base" />

          <div className="timeline-steps">
            {TIMELINE_STEPS.map((step, idx) => {
              const IconComp = step.icon;
              const isActive = activeStep >= idx;

              return (
                <div key={idx} className={`timeline-step ${isActive ? 'timeline-step--active' : ''}`}>
                  <div className="timeline-step__marker">
                    <span className={`step-glow-dot ${isActive ? 'step-glow-dot--active' : ''}`} />
                    <div className="timeline-step__icon-box">
                      <IconComp size={18} />
                    </div>
                  </div>
                  
                  <div className="timeline-step__card">
                    <div className="timeline-step__inner-grid">
                      <div className="timeline-step__info">
                        <span className="timeline-step__number font-mono">{step.phase}</span>
                        <h3 className="timeline-step__title">{step.title}</h3>
                        <p className="timeline-step__desc">{step.desc}</p>
                      </div>
                      <div className="timeline-step__visual">
                        {renderIllustration(step.illustration)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

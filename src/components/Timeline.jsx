import './Timeline.css';
import { ArrowPath, Cog8Tooth, ChartPie, Cube16Solid, ArrowTrendingUp } from '../assets/svg/icons';

const TIMELINE_STEPS = [
  {
    phase: '01',
    title: 'Collect',
    desc: 'Ingest raw data from any database, webhook, or cloud API instantly.',
    icon: ArrowPath,
  },
  {
    phase: '02',
    title: 'Transform',
    desc: 'Automatically normalize schemas, handle type casting, and deduplicate records.',
    icon: Cog8Tooth,
  },
  {
    phase: '03',
    title: 'Analyze',
    desc: 'Run real-time intelligence checks, validate schemas, and calculate metrics.',
    icon: ChartPie,
  },
  {
    phase: '04',
    title: 'Automate',
    desc: 'Deploy autonomous agents to trigger custom alert scripts or run background syncs.',
    icon: ArrowTrendingUp,
  },
  {
    phase: '05',
    title: 'Deploy',
    desc: 'Push computed payloads directly into warehouses or third-party targets.',
    icon: Cube16Solid,
  },
];

export default function Timeline() {
  return (
    <section className="timeline-section" id="timeline" aria-labelledby="timeline-heading">
      <div className="container">
        <div className="timeline-header">
          <p className="eyebrow">The Pipeline Lifecycle</p>
          <h2 id="timeline-heading" className="timeline-title">End-to-End Orchestration</h2>
          <p className="timeline-subtitle">Watch how Vectra handles your data seamlessly from source to destination.</p>
        </div>

        <div className="timeline-track-container">
          {/* Pulsing vertical path line */}
          <div className="timeline-line-glow" />

          <div className="timeline-steps">
            {TIMELINE_STEPS.map((step, idx) => {
              const IconComp = step.icon;
              return (
                <div key={idx} className="timeline-step">
                  <div className="timeline-step__marker">
                    <span className="step-glow-dot" />
                    <div className="timeline-step__icon-box">
                      <IconComp size={20} />
                    </div>
                  </div>
                  
                  <div className="timeline-step__card">
                    <span className="timeline-step__number font-mono">{step.phase}</span>
                    <h3 className="timeline-step__title">{step.title}</h3>
                    <p className="timeline-step__desc">{step.desc}</p>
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

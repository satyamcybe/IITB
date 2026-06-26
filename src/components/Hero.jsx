import { ArrowTrendingUp } from '../assets/svg/icons';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* Background ambient glow */}
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__glow hero__glow--secondary" aria-hidden="true" />

      <div className="container hero__content">
        {/* Eyebrow */}
        <p className="eyebrow animate-entry animate-entry-1">
          <ArrowTrendingUp size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.5rem' }} />
          AI-Powered Data Automation
        </p>

        {/* Headline — single h1 on the page */}
        <h1 className="hero__title animate-entry animate-entry-2">
          Automate Your Data
          <br />
          <span className="hero__title-accent">Pipeline with AI</span>
        </h1>

        {/* Subtitle */}
        <p className="hero__subtitle animate-entry animate-entry-3">
          Transform raw data into actionable insights. Vectra&apos;s intelligent agents
          handle ingestion, transformation, and delivery — so your team can focus on
          what matters.
        </p>

        {/* CTAs */}
        <div className="hero__ctas animate-entry animate-entry-4">
          <a href="#pricing" className="hero__cta-primary">
            Start Free Trial
          </a>
          <a href="#features" className="hero__cta-secondary">
            Explore Features
          </a>
        </div>

        {/* Stats bar */}
        <div className="hero__stats animate-entry animate-entry-5">
          <div className="hero__stat">
            <span className="stat-number hero__stat-number">10K+</span>
            <span className="hero__stat-label">Pipelines Running</span>
          </div>
          <div className="hero__stat-divider" aria-hidden="true" />
          <div className="hero__stat">
            <span className="stat-number hero__stat-number">99.9%</span>
            <span className="hero__stat-label">Uptime SLA</span>
          </div>
          <div className="hero__stat-divider" aria-hidden="true" />
          <div className="hero__stat">
            <span className="stat-number hero__stat-number">150+</span>
            <span className="hero__stat-label">Integrations</span>
          </div>
        </div>
      </div>
    </section>
  );
}

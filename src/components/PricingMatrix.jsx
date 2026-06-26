import { useState } from 'react';
import { TIERS, TIER_ORDER } from '../config/pricing';
import PricingCard from './PricingCard';
import PricingControls from './PricingControls';
import './PricingMatrix.css';

// Localized ROI Calculator to preserve render-isolation on pricing grid
function ROICalculator() {
  const [events, setEvents] = useState(5000000); // Default 5M events

  const engineerHoursSaved = Math.min(160, Math.floor((events / 1000000) * 8));
  const serverCostSaved = Math.floor((events / 1000000) * 140);
  const monthlySavings = (engineerHoursSaved * 75) + serverCostSaved;

  return (
    <div className="roi-calculator">
      <h3>Estimate Your Team&apos;s Return</h3>
      <p className="roi-calculator__desc">Select your estimated monthly event volume to calculate engineering hours and cost savings.</p>
      
      <div className="roi-calculator__controls">
        <div className="slider-row">
          <label htmlFor="roi-slider" className="font-mono">EVENTS / MONTH: <span className="text-accent">{(events / 1000000).toFixed(1)}M</span></label>
          <input
            id="roi-slider"
            type="range"
            min="1000000"
            max="50000000"
            step="1000000"
            value={events}
            onChange={(e) => setEvents(parseInt(e.target.value))}
            className="roi-slider-input"
          />
        </div>

        <div className="roi-results-grid">
          <div className="roi-result-box">
            <span className="roi-label font-mono">DEV HOURS SAVED</span>
            <span className="roi-val font-mono">{engineerHoursSaved} hrs/mo</span>
          </div>
          <div className="roi-result-box">
            <span className="roi-label font-mono">SERVER EFFICIENCY GAIN</span>
            <span className="roi-val font-mono">${serverCostSaved.toLocaleString()} saved</span>
          </div>
          <div className="roi-result-box highlight-savings">
            <span className="roi-label font-mono">TOTAL ESTIMATED SAVINGS</span>
            <span className="roi-val font-mono text-accent">${monthlySavings.toLocaleString()}/mo</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Collapsable Comparison Matrix Table
function FeatureMatrix() {
  const [open, setOpen] = useState(false);

  const COMPARISONS = [
    { name: 'Custom Pipelines', starter: 'Up to 5', pro: 'Unlimited', enterprise: 'Unlimited' },
    { name: 'Auto-Healing Schemas', starter: 'Basic', pro: 'Advanced (AI-Driven)', enterprise: 'Advanced (AI-Driven)' },
    { name: 'Data Ingest Latency', starter: '< 5 seconds', pro: '< 100ms real-time', enterprise: '< 10ms dedicated' },
    { name: 'SLA Guarantee', starter: '99.9%', pro: '99.99%', enterprise: '99.999% custom' },
    { name: 'SOC2 & HIPAA Compliance', starter: '❌', pro: '✔️', enterprise: '✔️' },
    { name: 'Dedicated Support', starter: 'Email only', pro: 'Priority Slack (12hr)', enterprise: 'Dedicated Architect (24/7)' },
  ];

  return (
    <div className="feature-comparison">
      <button 
        className="feature-comparison__trigger font-mono"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>{open ? 'Hide Full Feature Comparison Matrix' : 'Show Full Feature Comparison Matrix'}</span>
        <span className="trigger-icon">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="comparison-table-wrapper">
          <table className="comparison-table">
            <thead>
              <tr>
                <th className="font-mono">FEATURE SET</th>
                <th className="font-mono text-dim">STARTER</th>
                <th className="font-mono text-accent">PRO</th>
                <th className="font-mono text-saffron">ENTERPRISE</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISONS.map((row, i) => (
                <tr key={i}>
                  <td>{row.name}</td>
                  <td className="font-mono text-dim">{row.starter}</td>
                  <td className="font-mono">{row.pro}</td>
                  <td className="font-mono">{row.enterprise}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// FAQ Accordion Component
function FAQSection() {
  const [activeIdx, setActiveIdx] = useState(-1);

  const FAQS = [
    {
      q: 'What databases does Vectra support?',
      a: 'Vectra integrates out of the box with over 150 tools, including Snowflake, Google BigQuery, PostgreSQL, and Amazon Redshift.'
    },
    {
      q: 'How does Vectra handle schema changes?',
      a: "Vectra's intelligent AI agents automatically detect type discrepancies, repair schema drift, and normalize formats without breaking pipelines."
    },
    {
      q: 'Can I migrate from custom python scripts?',
      a: "Yes, Vectra's agent can parse standard cron scripts or Airflow pipelines and recreate them as managed cloud workflows automatically."
    }
  ];

  return (
    <div className="pricing-faq">
      <h3>Frequently Asked Questions</h3>
      <div className="faq-list">
        {FAQS.map((faq, idx) => {
          const isOpen = activeIdx === idx;
          return (
            <div key={idx} className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
              <button 
                className="faq-question font-mono"
                onClick={() => setActiveIdx(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
              >
                <span>{faq.q}</span>
                <span className="faq-icon">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && <p className="faq-answer">{faq.a}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function PricingMatrix() {
  return (
    <section className="pricing-matrix" id="pricing" aria-labelledby="pricing-heading">
      <div className="container">
        <div className="pricing-matrix__header">
          <p className="eyebrow">Pricing Matrix</p>
          <h2 id="pricing-heading" className="pricing-matrix__title">
            Simple, transparent pricing
          </h2>
          <p className="pricing-matrix__subtitle">
            Choose the plan that fits your team. All plans include a 14-day free trial
            with no credit card required.
          </p>
        </div>

        <PricingControls />

        <div className="pricing-matrix__grid">
          {TIER_ORDER.map(tierId => (
            <PricingCard key={tierId} tier={TIERS[tierId]} />
          ))}
        </div>

        {/* ROI Calculator */}
        <ROICalculator />

        {/* Feature Comparison */}
        <FeatureMatrix />

        {/* Trusted Payment Badges */}
        <div className="pricing-payment-badges">
          <p className="font-mono text-dim">SECURE TRANSACTION VERIFIED BY</p>
          <div className="badge-row">
            <span className="payment-badge">STRIPE SECURE</span>
            <span className="payment-badge">VISA</span>
            <span className="payment-badge">MASTERCARD</span>
            <span className="payment-badge">AMERICAN EXPRESS</span>
          </div>
        </div>

        {/* FAQ Accordion */}
        <FAQSection />
      </div>
    </section>
  );
}

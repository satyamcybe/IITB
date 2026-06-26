import { TIERS, TIER_ORDER } from '../config/pricing';
import PricingCard from './PricingCard';
import PricingControls from './PricingControls';
import './PricingMatrix.css';

/**
 * PricingMatrix — Renders the pricing section.
 * 
 * Architecture for render isolation:
 * - PricingControls writes to the pub-sub store imperatively
 * - PricingCard is React.memo'd and never re-renders
 * - PriceDisplay (inside each card) subscribes to store, writes via ref.textContent
 * - This component renders exactly ONCE — no state, no context, no re-renders
 */
export default function PricingMatrix() {
  return (
    <section className="pricing-matrix" id="pricing" aria-labelledby="pricing-heading">
      <div className="container">
        <div className="pricing-matrix__header">
          <p className="eyebrow">Pricing</p>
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
      </div>
    </section>
  );
}

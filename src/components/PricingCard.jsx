import { memo } from 'react';
import PriceDisplay from './PriceDisplay';

/**
 * PricingCard — React.memo'd so it never re-renders after initial mount.
 * Props (tier data, features) have stable identity and never change.
 * Only the PriceDisplay child updates (via imperative DOM writes).
 */
const PricingCard = memo(function PricingCard({ tier }) {
  return (
    <article className={`pricing-card ${tier.popular ? 'pricing-card--popular' : ''}`}>
      {tier.popular && (
        <div className="pricing-card__badge">Most Popular</div>
      )}
      <div className="pricing-card__header">
        <h3 className="pricing-card__name">{tier.name}</h3>
        <p className="pricing-card__description">{tier.description}</p>
      </div>

      <div className="pricing-card__price">
        <PriceDisplay tierId={tier.id} />
      </div>

      <ul className="pricing-card__features">
        {tier.features.map((feature, i) => (
          <li key={i} className="pricing-card__feature">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }}>
              <path fill="currentColor" d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.75.75 0 0 1 1.06-1.06L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"/>
            </svg>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href="#"
        className={`pricing-card__cta ${tier.popular ? 'pricing-card__cta--primary' : ''}`}
      >
        {tier.cta}
      </a>
    </article>
  );
});

export default PricingCard;

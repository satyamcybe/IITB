import { memo } from 'react';
import PriceDisplay from './PriceDisplay';

/**
 * PricingCard — React.memo'd so it never re-renders after initial mount.
 * Props (tier data, features) have stable identity and never change.
 * Only the PriceDisplay child updates (via imperative DOM writes).
 * Mouse spotlight effect is applied locally using non-react-rendering inline cursor tracking.
 */
const PricingCard = memo(function PricingCard({ tier }) {
  return (
    <article
      className={`pricing-card ${tier.popular ? 'pricing-card--popular' : ''}`}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
        e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
      }}
    >
      {tier.popular && (
        <div className="pricing-card__badge">Most Popular</div>
      )}
      <div className="pricing-card__header">
        <h3 className="pricing-card__name font-mono">{tier.name}</h3>
        <p className="pricing-card__description">{tier.description}</p>
      </div>

      <div className="pricing-card__price">
        <PriceDisplay tierId={tier.id} />
      </div>

      <ul className="pricing-card__features">
        {tier.features.map((feature, i) => (
          <li key={i} className="pricing-card__feature">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="pricing-card__check-icon">
              <path fill="currentColor" d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.75.75 0 0 1 1.06-1.06L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"/>
            </svg>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href="#pricing"
        className={`pricing-card__cta ${tier.popular ? 'pricing-card__cta--primary' : ''}`}
      >
        {tier.cta}
      </a>

      {/* Mouse Spotlight Glow Overlay */}
      <div className="pricing-card__glow" aria-hidden="true" />
    </article>
  );
});

export default PricingCard;

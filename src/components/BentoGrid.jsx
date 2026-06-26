import { ICON_MAP } from '../assets/svg/icons';
import './BentoGrid.css';

export default function BentoGrid({ features, activeIndex, onSetActive }) {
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
            tabIndex={0}
            role="button"
            aria-label={`Feature: ${feature.title}`}
          >
            <div className="bento-card__icon">
              {IconComponent && <IconComponent size={28} />}
            </div>
            <h3 className="bento-card__title">{feature.title}</h3>
            <p className="bento-card__description">{feature.description}</p>
            <div className="bento-card__glow" aria-hidden="true" />
          </article>
        );
      })}
    </div>
  );
}

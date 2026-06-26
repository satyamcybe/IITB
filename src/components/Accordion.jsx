import { ICON_MAP, ChevronDown } from '../assets/svg/icons';
import './Accordion.css';

export default function Accordion({ features, activeIndex, onSetActive }) {
  return (
    <div className="accordion" role="list">
      {features.map((feature, index) => {
        const IconComponent = ICON_MAP[feature.icon];
        const isOpen = activeIndex === index;

        return (
          <article
            key={feature.id}
            className={`accordion__item ${isOpen ? 'accordion__item--open' : ''}`}
            role="listitem"
          >
            <button
              className="accordion__trigger"
              onClick={() => onSetActive(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              aria-controls={`accordion-panel-${feature.id}`}
              id={`accordion-trigger-${feature.id}`}
            >
              <div className="accordion__trigger-left">
                <div className="accordion__icon">
                  {IconComponent && <IconComponent size={22} />}
                </div>
                <h3 className="accordion__title">{feature.title}</h3>
              </div>
              <span className={`accordion__chevron ${isOpen ? 'accordion__chevron--open' : ''}`}>
                <ChevronDown size={20} />
              </span>
            </button>

            <div
              className="accordion__panel"
              id={`accordion-panel-${feature.id}`}
              role="region"
              aria-labelledby={`accordion-trigger-${feature.id}`}
            >
              <div className="accordion__panel-inner">
                <p className="accordion__description">{feature.description}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

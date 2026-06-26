import { useState, useRef, useEffect } from 'react';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { FEATURES } from '../config/features';
import BentoGrid from './BentoGrid';
import Accordion from './Accordion';
import './FeatureShowcase.css';

/**
 * FeatureShowcase — Wrapper with Context Lock
 * 
 * Lifts activeIndex once at this level, shared by both BentoGrid and Accordion.
 * When breakpoint changes, the active index transfers automatically:
 * - If card #3 is hovered on desktop and user resizes past mobile breakpoint,
 *   accordion panel #3 opens smoothly.
 */
export default function FeatureShowcase() {
  const { isMobile } = useBreakpoint();
  const [activeIndex, setActiveIndex] = useState(-1);
  const prevMobileRef = useRef(isMobile);

  // Context Lock: transfer active state on breakpoint change
  useEffect(() => {
    if (prevMobileRef.current !== isMobile) {
      // Transitioning from desktop to mobile — keep the active index
      // If there was an active hover on desktop, it becomes the open panel on mobile
      // No action needed since activeIndex is already shared
      prevMobileRef.current = isMobile;
    }
  }, [isMobile]);

  return (
    <section className="feature-showcase" id="features" aria-labelledby="features-heading">
      <div className="container">
        <div className="feature-showcase__header">
          <p className="eyebrow">Core Capabilities</p>
          <h2 id="features-heading" className="feature-showcase__title">
            Built for modern data teams
          </h2>
          <p className="feature-showcase__subtitle">
            Six powerful modules working together to automate your entire data lifecycle —
            from ingestion to insights.
          </p>
        </div>

        <div className="feature-showcase__content">
          {isMobile ? (
            <Accordion
              features={FEATURES}
              activeIndex={activeIndex}
              onSetActive={setActiveIndex}
            />
          ) : (
            <BentoGrid
              features={FEATURES}
              activeIndex={activeIndex}
              onSetActive={setActiveIndex}
            />
          )}
        </div>
      </div>
    </section>
  );
}

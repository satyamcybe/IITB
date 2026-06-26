import { useRef, useEffect } from 'react';
import { computePrice } from '../config/pricing';
import { subscribe, getState } from '../config/pricingStore';

/**
 * PriceDisplay — Render-isolated leaf component.
 * 
 * Subscribes to the pub-sub pricing store and writes price updates
 * directly to ref.current.textContent — NEVER triggers a React re-render.
 * 
 * In Chrome DevTools Profiler, only the DOM text node flashes when
 * currency/cycle changes, not the card, grid, or page.
 */
export default function PriceDisplay({ tierId }) {
  const priceRef = useRef(null);
  const billedRef = useRef(null);

  // Compute and write price imperatively
  const updatePrice = (storeState) => {
    const result = computePrice({
      tierId,
      cycle: storeState.cycle,
      currencyCode: storeState.currency,
    });

    if (priceRef.current) {
      priceRef.current.textContent = `${result.symbol}${result.amount}`;
    }
    if (billedRef.current) {
      billedRef.current.textContent = result.billedAs;
    }
  };

  useEffect(() => {
    // Set initial price
    updatePrice(getState());

    // Subscribe to store changes — imperative DOM writes, no setState
    const unsubscribe = subscribe(updatePrice);
    return unsubscribe;
  }, [tierId]);

  // Initial render — compute once for SSR/initial paint
  const initial = computePrice({
    tierId,
    cycle: getState().cycle,
    currencyCode: getState().currency,
  });

  return (
    <div className="price-display">
      <span className="price-display__amount stat-number" ref={priceRef}>
        {initial.symbol}{initial.amount}
      </span>
      <span className="price-display__billed" ref={billedRef}>
        {initial.billedAs}
      </span>
    </div>
  );
}

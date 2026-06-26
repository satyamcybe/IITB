import { memo, useState, useEffect } from 'react';
import { ChevronUpSolid, ArrowTrendingUp } from '../assets/svg/icons';
import { CURRENCIES } from '../config/pricing';
import { setCycle, setCurrency, getState, subscribe } from '../config/pricingStore';
import './PricingControls.css';

/**
 * PricingControls — billing toggle + currency dropdown.
 * Calls store.setCycle() / store.setCurrency() imperatively.
 * These are NOT React setState — they notify PriceDisplay subscribers directly.
 * 
 * Uses local state only for the UI appearance of the controls themselves
 * (which toggle is active, which dropdown item is selected).
 */
const PricingControls = memo(function PricingControls() {
  const [cycle, setLocalCycle] = useState(getState().cycle);
  const [currency, setLocalCurrency] = useState(getState().currency);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Sync local state with store (in case store changes externally)
  useEffect(() => {
    return subscribe((state) => {
      setLocalCycle(state.cycle);
      setLocalCurrency(state.currency);
    });
  }, []);

  const handleCycleChange = (newCycle) => {
    setCycle(newCycle); // Imperative store update — no parent re-render
  };

  const handleCurrencyChange = (code) => {
    setCurrency(code); // Imperative store update — no parent re-render
    setDropdownOpen(false);
  };

  return (
    <div className="pricing-controls">
      {/* Billing toggle */}
      <div className="pricing-controls__toggle" role="radiogroup" aria-label="Billing period">
        <button
          className={`pricing-controls__toggle-btn ${cycle === 'monthly' ? 'pricing-controls__toggle-btn--active' : ''}`}
          onClick={() => handleCycleChange('monthly')}
          role="radio"
          aria-checked={cycle === 'monthly'}
        >
          Monthly
        </button>
        <button
          className={`pricing-controls__toggle-btn ${cycle === 'annual' ? 'pricing-controls__toggle-btn--active' : ''}`}
          onClick={() => handleCycleChange('annual')}
          role="radio"
          aria-checked={cycle === 'annual'}
        >
          Annual
          <span className="pricing-controls__save-badge">
            <ArrowTrendingUp size={12} />
            Save 20%
          </span>
        </button>
      </div>

      {/* Currency dropdown */}
      <div className="pricing-controls__currency">
        <button
          className="pricing-controls__currency-trigger"
          onClick={() => setDropdownOpen(!dropdownOpen)}
          aria-expanded={dropdownOpen}
          aria-haspopup="listbox"
        >
          <span>{CURRENCIES[currency].symbol} {currency}</span>
          <ChevronUpSolid
            size={16}
            className={`pricing-controls__currency-chevron ${dropdownOpen ? 'pricing-controls__currency-chevron--open' : ''}`}
          />
        </button>

        {dropdownOpen && (
          <ul className="pricing-controls__dropdown" role="listbox" aria-label="Select currency">
            {Object.values(CURRENCIES).map(cur => (
              <li key={cur.code}>
                <button
                  className={`pricing-controls__dropdown-item ${currency === cur.code ? 'pricing-controls__dropdown-item--active' : ''}`}
                  onClick={() => handleCurrencyChange(cur.code)}
                  role="option"
                  aria-selected={currency === cur.code}
                >
                  {cur.symbol} {cur.code}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
});

export default PricingControls;

/* ============================================================
   PRICING STORE — Pub/Sub for render-isolated currency/cycle changes.
   
   This is NOT React state. It's a tiny event emitter that price-leaf
   components subscribe to. When currency/cycle changes, subscribers
   write directly to ref.current.textContent — no React re-renders.
   
   This architecture ensures Chrome DevTools Profiler shows only
   the DOM text nodes flashing, not the card grid or page.
   ============================================================ */

let state = {
  cycle: 'monthly',       // 'monthly' | 'annual'
  currency: 'USD',        // 'USD' | 'INR' | 'EUR'
};

const listeners = new Set();

export function getState() {
  return { ...state };
}

export function setCycle(cycle) {
  if (state.cycle === cycle) return;
  state = { ...state, cycle };
  notify();
}

export function setCurrency(currency) {
  if (state.currency === currency) return;
  state = { ...state, currency };
  notify();
}

export function subscribe(listener) {
  listeners.add(listener);
  // Return unsubscribe function
  return () => listeners.delete(listener);
}

function notify() {
  const current = getState();
  listeners.forEach(fn => fn(current));
}

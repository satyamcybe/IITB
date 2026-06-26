import { useState, useEffect } from 'react';

const MOBILE_BREAKPOINT = 768;
let debounceTimer = null;

/**
 * Debounced media query hook for mobile breakpoint detection.
 * Returns { isMobile } — clean listener teardown, no layout thrashing.
 */
export function useBreakpoint() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < MOBILE_BREAKPOINT;
  });

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);

    const handleChange = (e) => {
      // Debounce to prevent layout thrashing
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        setIsMobile(e.matches);
      }, 100);
    };

    // Set initial value
    setIsMobile(mql.matches);

    // Listen for changes
    mql.addEventListener('change', handleChange);

    return () => {
      mql.removeEventListener('change', handleChange);
      if (debounceTimer) clearTimeout(debounceTimer);
    };
  }, []);

  return { isMobile };
}

/* ============================================================
   PRICING MATRIX — Pure configuration + computation
   Zero hardcoded price strings. Every displayed price is derived.
   ============================================================ */

export const TIERS = {
  starter: {
    id: 'starter',
    name: 'Starter',
    baseMonthlyUSD: 29,
    description: 'Perfect for small teams getting started with data automation.',
    features: [
      '5 data pipelines',
      '10GB storage',
      'Basic analytics dashboard',
      'Email support',
      'API access',
    ],
    cta: 'Start Free Trial',
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    baseMonthlyUSD: 79,
    description: 'For growing teams that need advanced automation and insights.',
    popular: true,
    features: [
      'Unlimited pipelines',
      '100GB storage',
      'Advanced real-time analytics',
      'Priority support',
      'Custom integrations',
      'Team collaboration',
      'SSO authentication',
    ],
    cta: 'Get Started',
  },
  enterprise: {
    id: 'enterprise',
    name: 'Enterprise',
    baseMonthlyUSD: 199,
    description: 'Full-scale AI automation for organizations with complex needs.',
    features: [
      'Everything in Pro',
      'Unlimited storage',
      'Dedicated infrastructure',
      '24/7 phone support',
      'Custom ML models',
      'SLA guarantee',
      'On-prem deployment',
      'Audit logging',
    ],
    cta: 'Contact Sales',
  },
};

export const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', tariff: 1.0 },
  INR: { code: 'INR', symbol: '₹', tariff: 83.0 },
  EUR: { code: 'EUR', symbol: '€', tariff: 0.92 },
};

export const ANNUAL_DISCOUNT = 0.8; // 20% off

export const TIER_ORDER = ['starter', 'pro', 'enterprise'];

/**
 * Pure function: computes displayed price from the matrix.
 * No hardcoded strings — everything derives from config above.
 */
export function computePrice({ tierId, cycle, currencyCode }) {
  const tier = TIERS[tierId];
  if (!tier) throw new Error(`Unknown tier: ${tierId}`);

  const currency = CURRENCIES[currencyCode];
  if (!currency) throw new Error(`Unknown currency: ${currencyCode}`);

  const monthlyInCurrency = Math.round(tier.baseMonthlyUSD * currency.tariff);
  const amount = cycle === 'annual'
    ? Math.round(monthlyInCurrency * ANNUAL_DISCOUNT)
    : monthlyInCurrency;

  return {
    symbol: currency.symbol,
    amount,
    billedAs: cycle === 'annual' ? '/mo, billed annually' : '/month',
    annualTotal: cycle === 'annual' ? amount * 12 : null,
  };
}

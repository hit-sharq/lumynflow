export type BillingCycle = 'monthly' | 'annual'

/** Months included free when a plan is billed annually. */
export const ANNUAL_FREE_MONTHS = 2

export type PricingPlan = {
  id: string
  name: string
  summary: string
  monthlyPriceKes: number | null
  limits: {
    workflows: string
    executionsPerMonth: string
    teamMembers: string
  }
  features: string[]
  ctaLabel: string
  ctaHref: string
  recommended?: boolean
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    summary: 'Try Lumyn Flow with a small team.',
    monthlyPriceKes: 0,
    limits: { workflows: '2', executionsPerMonth: '50', teamMembers: '1' },
    features: ['Basic forms', 'Basic task management'],
    ctaLabel: 'Start for free',
    ctaHref: '/sign-up',
  },
  {
    id: 'starter',
    name: 'Starter',
    summary: 'Automate everyday approvals for a growing team.',
    monthlyPriceKes: 1000,
    limits: { workflows: '10', executionsPerMonth: '500', teamMembers: '3' },
    features: ['Unlimited forms', 'Basic analytics', 'Email notifications'],
    ctaLabel: 'Choose Starter',
    ctaHref: '/sign-up',
  },
  {
    id: 'professional',
    name: 'Professional',
    summary: 'Automation and integrations for operations teams.',
    monthlyPriceKes: 2500,
    limits: { workflows: '50', executionsPerMonth: '5,000', teamMembers: '10' },
    features: [
      'Advanced analytics',
      'Workflow templates',
      'Integrations',
      'Priority support',
    ],
    ctaLabel: 'Choose Professional',
    ctaHref: '/sign-up',
    recommended: true,
  },
  {
    id: 'business',
    name: 'Business',
    summary: 'Full automation and reporting across the business.',
    monthlyPriceKes: 5000,
    limits: {
      workflows: 'Unlimited',
      executionsPerMonth: '20,000',
      teamMembers: '25',
    },
    features: [
      'Advanced automation',
      'Full analytics',
      'Custom automations',
      'Priority support',
    ],
    ctaLabel: 'Choose Business',
    ctaHref: '/sign-up',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    summary: 'Custom limits, security and support for large organisations.',
    monthlyPriceKes: null,
    limits: {
      workflows: 'Custom',
      executionsPerMonth: 'Custom',
      teamMembers: 'Custom',
    },
    features: [
      'Dedicated support',
      'Custom integrations',
      'Advanced security options',
    ],
    ctaLabel: 'Contact sales',
    ctaHref: '/sign-up',
  },
]

export function annualPriceKes(monthlyPriceKes: number) {
  return monthlyPriceKes * (12 - ANNUAL_FREE_MONTHS)
}

export function formatKes(amount: number) {
  return `KES ${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`
}

/**
 * Client-side live pricing: fetches the admin-managed prices from the DB and
 * falls back to the static defaults. Returns prices keyed by plan id plus a
 * refresh function.
 */
export type LivePrices = Record<string, number>

export function defaultPriceMap(): LivePrices {
  return Object.fromEntries(
    PRICING_PLANS.filter((p) => p.monthlyPriceKes !== null).map((p) => [p.id, p.monthlyPriceKes as number]),
  )
}

'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Check } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  ANNUAL_FREE_MONTHS,
  annualPriceKes,
  formatKes,
  PRICING_PLANS,
  type BillingCycle,
  type PricingPlan,
  type LivePrices,
} from '@/lib/pricing'
import { useLivePricing } from '@/lib/use-live-pricing'

const BILLING_OPTIONS: { value: BillingCycle; label: string }[] = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'annual', label: `Annual (${ANNUAL_FREE_MONTHS} months free)` },
]

function PlanPrice({ plan, cycle, prices }: { plan: PricingPlan; cycle: BillingCycle; prices: LivePrices }) {
  const monthly = plan.monthlyPriceKes === null ? null : (prices[plan.id] ?? plan.monthlyPriceKes)
  if (monthly === null) {
    return <p className="text-3xl font-semibold tracking-tight text-foreground">Custom</p>
  }
  if (monthly === 0) {
    return <p className="text-3xl font-semibold tracking-tight text-foreground">KES 0</p>
  }
  if (cycle === 'annual') {
    return (
      <p className="flex items-baseline gap-1 text-3xl font-semibold tracking-tight text-foreground">
        {formatKes(annualPriceKes(monthly))}
        <span className="text-sm font-normal text-muted-foreground">/year</span>
      </p>
    )
  }
  return (
    <p className="flex items-baseline gap-1 text-3xl font-semibold tracking-tight text-foreground">
      {formatKes(monthly)}
      <span className="text-sm font-normal text-muted-foreground">/month</span>
    </p>
  )
}

export function PricingSection() {
  const [cycle, setCycle] = useState<BillingCycle>('monthly')
  const { prices } = useLivePricing()

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="dash-enter mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium text-primary">Pricing</p>
        <h2 id="pricing-heading" className="mt-2 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Plans that grow with your operations
        </h2>
        <p className="mt-4 text-muted-foreground">Prices are in Kenyan shillings (KES). Change or cancel your plan at any time.</p>
      </div>

      <div role="group" aria-label="Billing period" className="mx-auto mt-8 flex w-fit rounded-lg border border-border bg-muted p-1">
        {BILLING_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={cycle === option.value}
            onClick={() => setCycle(option.value)}
            className={
              cycle === option.value
                ? 'rounded-md bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm'
                : 'rounded-md px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground'
            }
          >
            {option.label}
          </button>
        ))}
      </div>

      <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
        {PRICING_PLANS.map((plan) => (
          <li key={plan.id} className="flex">
            <Card
              className={`dash-enter dash-card-hover flex w-full flex-col gap-6 p-6 ${
                plan.recommended ? 'border-primary ring-2 ring-primary' : ''
              }`}
            >
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                  {plan.recommended && <Badge className="whitespace-nowrap">Recommended</Badge>}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{plan.summary}</p>
              </div>

              <PlanPrice plan={plan} cycle={cycle} prices={prices} />

              <dl className="grid grid-cols-1 gap-2 rounded-lg bg-muted p-3 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">Workflows</dt>
                  <dd className="font-medium text-foreground">{plan.limits.workflows}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">Executions / month</dt>
                  <dd className="font-medium text-foreground">{plan.limits.executionsPerMonth}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">Team members</dt>
                  <dd className="font-medium text-foreground">{plan.limits.teamMembers}</dd>
                </div>
              </dl>

              <ul className="flex flex-1 flex-col gap-2">
                {plan.features.map((feature, index) => (
                  <li key={`${plan.id}-${index}`} className="flex items-start gap-2 text-sm text-foreground">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.recommended ? 'default' : 'outline'}
                className="w-full"
                nativeButton={false}
                render={<Link href={plan.ctaHref} />}
              >
                {plan.ctaLabel}
              </Button>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  )
}

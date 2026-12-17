'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ANNUAL_FREE_MONTHS, PRICING_PLANS, annualPriceKes, formatKes, type BillingCycle } from '@/lib/pricing'
import { useLivePricing } from '@/lib/use-live-pricing'
import { PageHeader } from '@/components/shared/page-header'
import { cn } from '@/lib/utils'

type Pending = { planId: string; cycle: BillingCycle } | null

export default function BillingPage() {
  const [cycle, setCycle] = useState<BillingCycle>('monthly')
  const [pending, setPending] = useState<Pending>(null)
  const [error, setError] = useState<string | null>(null)
  const searchParams = useSearchParams()

  const status = searchParams.get('status')

  async function choosePlan(planId: string) {
    setError(null)
    setPending({ planId, cycle })
    try {
      const res = await fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId, cycle }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) {
        throw new Error(data?.error || 'Could not start checkout.')
      }
      if (data?.checkoutUrl) {
        window.location.assign(data.checkoutUrl)
        return
      }
      throw new Error('No checkout link returned.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setPending(null)
    }
  }

  const isPaidPlan = (planId: string) =>
    PRICING_PLANS.find((plan) => plan.id === planId)?.monthlyPriceKes !== null &&
    PRICING_PLANS.find((plan) => plan.id === planId)?.monthlyPriceKes !== 0

  const { prices } = useLivePricing()

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Account"
        title="Billing"
        description="Choose the plan that fits your team."
      />

      {status === 'success' && (
        <div className="rounded-lg border border-success/30 bg-success/10 px-4 py-3 text-sm text-success-foreground">
          Payment received — your plan is being activated. It may take a few seconds.
        </div>
      )}
      {status === 'cancel' && (
        <div className="rounded-lg border border-warning/30 bg-warning/10 px-4 py-3 text-sm text-warning-foreground">
          Checkout was cancelled. No charge was made.
        </div>
      )}
      {error && (
        <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <div className="flex justify-center">
        <div className="flex rounded-lg border border-border bg-card p-1">
          {(['monthly', 'annual'] as BillingCycle[]).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setCycle(option)}
              className={
                option === cycle
                  ? 'rounded-md bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground'
                  : 'rounded-md px-4 py-1.5 text-sm font-medium hover:bg-muted'
              }
            >
              {option === 'monthly' ? 'Monthly' : 'Annual'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {PRICING_PLANS.map((plan) => {
          const live = prices[plan.id]
          const monthly = plan.monthlyPriceKes === null ? null : (live ?? plan.monthlyPriceKes)
          const price =
            monthly === null ? 'Custom' : cycle === 'monthly' ? formatKes(monthly) : formatKes(annualPriceKes(monthly))
          const isPending = pending?.planId === plan.id
          const paid = isPaidPlan(plan.id)

          return (
            <Card key={plan.id} className={cn(plan.recommended && 'border-brand')}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {plan.name}
                  {plan.recommended && <span className="rounded-full bg-brand px-2 py-0.5 text-xs font-medium text-brand-foreground">Recommended</span>}
                </CardTitle>
                <p className="text-sm text-muted-foreground">{plan.summary}</p>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <p className="text-3xl font-semibold">{price}</p>
                  <p className="text-xs text-muted-foreground">
                    {monthly === null
                      ? 'Contact us'
                      : cycle === 'monthly'
                        ? 'per month'
                        : `${ANNUAL_FREE_MONTHS} months free`}
                  </p>
                </div>
                <ul className="flex flex-col gap-2 text-sm">
                  <li>Workflows: {plan.limits.workflows}</li>
                  <li>Executions / month: {plan.limits.executionsPerMonth}</li>
                  <li>Team members: {plan.limits.teamMembers}</li>
                </ul>
                <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
                  {plan.features.map((feature) => (
                    <li key={feature}>• {feature}</li>
                  ))}
                </ul>
                {plan.id === 'enterprise' ? (
                  <Link href="/sign-up">
                    <Button variant={plan.recommended ? 'default' : 'outline'} className="w-full">
                      {plan.ctaLabel}
                    </Button>
                  </Link>
                ) : paid ? (
                  <Button
                    className="w-full"
                    variant={plan.recommended ? 'default' : 'outline'}
                    disabled={pending !== null}
                    onClick={() => choosePlan(plan.id)}
                  >
                    {isPending ? 'Redirecting to payment…' : plan.ctaLabel}
                  </Button>
                ) : (
                  <Link href="/sign-up">
                    <Button variant={plan.recommended ? 'default' : 'outline'} className="w-full">
                      {plan.ctaLabel}
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

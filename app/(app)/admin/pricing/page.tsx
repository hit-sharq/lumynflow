'use client'

import { useEffect, useState } from 'react'
import { Check, Undo2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PageHeader } from '@/components/shared/page-header'
import { PRICING_PLANS, formatKes, type LivePrices } from '@/lib/pricing'
import { useIsAdmin } from '@/components/shared/use-is-admin'
import { redirect } from 'next/navigation'

export default function AdminPricingPage() {
  const isAdmin = useIsAdmin()
  const [prices, setPrices] = useState<LivePrices>({})
  const [saved, setSaved] = useState<LivePrices>({})
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')

  useEffect(() => {
    if (!isAdmin) redirect('/dashboard')
  }, [isAdmin])

  useEffect(() => {
    fetch('/api/admin/pricing')
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((rows: { id: string; monthlyPriceKes: number }[]) => {
        const map = Object.fromEntries(rows.map((r) => [r.id, r.monthlyPriceKes]))
        setPrices(map)
        setSaved(map)
      })
      .catch(() => setStatus('error'))
  }, [])

  const dirty = JSON.stringify(prices) !== JSON.stringify(saved)

  const save = async () => {
    setStatus('saving')
    const res = await fetch('/api/admin/pricing', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prices: PRICING_PLANS.filter((p) => prices[p.id] !== undefined).map((p) => ({
          id: p.id,
          monthlyPriceKes: prices[p.id],
        })),
      }),
    })
    if (res.ok) {
      setSaved({ ...prices })
      setStatus('saved')
      setTimeout(() => setStatus('idle'), 2000)
    } else {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  const revert = () => {
    setPrices({ ...saved })
    setStatus('idle')
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Admin"
        title="Subscription pricing"
        description="Set the monthly price for each plan in KES. Changes go live immediately."
      />

      <Card elevated>
        <CardHeader>
          <CardTitle>Plan prices</CardTitle>
          <CardDescription>Annual billing derives automatically (2 months free). Enterprise is always "Contact sales".</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {PRICING_PLANS.map((plan) => (
            <div key={plan.id} className="flex items-end gap-3">
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <Label htmlFor={`price-${plan.id}`}>
                  {plan.name}
                  <span className="ml-2 text-xs font-normal text-muted-foreground">{plan.summary}</span>
                </Label>
                {plan.monthlyPriceKes === null ? (
                  <Input id={`price-${plan.id}`} value="Contact sales" disabled />
                ) : (
                  <Input
                    id={`price-${plan.id}`}
                    type="number"
                    min={0}
                    value={prices[plan.id] ?? plan.monthlyPriceKes}
                    onChange={(e) => setPrices((prev) => ({ ...prev, [plan.id]: Number(e.target.value) }))}
                  />
                )}
              </div>
              {plan.monthlyPriceKes !== null && (
                <span className="shrink-0 pb-2.5 text-sm text-muted-foreground tabular-nums">
                  {prices[plan.id] !== undefined ? formatKes(prices[plan.id]) : ''}/mo
                </span>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex items-center gap-3">
        <Button onClick={save} disabled={!dirty || status === 'saving'}>
          <Check aria-hidden className="size-4" />
          {status === 'saving' ? 'Saving…' : 'Save prices'}
        </Button>
        <Button variant="outline" onClick={revert} disabled={!dirty}>
          <Undo2 aria-hidden className="size-4" />
          Revert
        </Button>
        {status === 'saved' && <span className="text-sm font-medium text-success-foreground">Saved — live now.</span>}
        {status === 'error' && <span className="text-sm font-medium text-destructive">Save failed — try again.</span>}
      </div>
    </div>
  )
}

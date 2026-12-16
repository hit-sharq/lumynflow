import type { Metadata } from 'next'
import { PricingSection } from '@/components/marketing/pricing-section'

export const metadata: Metadata = {
  title: 'Pricing | Lumyn Flow',
  description:
    'Simple plans for teams that need to run requests, approvals and tasks in one place. Start free or scale with a paid plan.',
  alternates: { canonical: '/pricing' },
}

export default function PricingPage() {
  return (
    <main id="main-content" className="flex min-h-svh flex-col bg-background">
      <div className="px-4 pt-16 text-center sm:px-6">
        <p className="text-sm font-medium text-primary">Pricing</p>
        <h1 className="mt-1 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Simple pricing that scales with your team
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-pretty text-muted-foreground">
          Start free, then upgrade when your workflows, team or volume grow. No lock-in.
        </p>
      </div>
      <PricingSection />
    </main>
  )
}

'use client'

import { ArrowRight, Plus, Workflow } from 'lucide-react'
import Link from 'next/link'
import { UpgradePrompt } from '@/components/shared/upgrade-prompt'
import { buttonVariants } from '@/components/ui/button'
import { ActivityChart } from './activity-chart'
import { DashboardHeader } from './dashboard-header'
import { GuideTour } from '@/components/onboarding/guide-tour'
import { HeroBanner } from './hero-banner'
import { MyTasksCard } from './my-tasks-card'
import { PlanCard } from './plan-card'
import { QuickActionsCard } from './quick-actions-card'
import { RecentActivityCard } from './recent-activity-card'
import { RecentWorkflowsCard } from './recent-workflows-card'
import { StatCards } from './stat-cards'

export function DashboardView() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <GuideTour />
      <div className="flex flex-col gap-6">
        <DashboardHeader />
        <HeroBanner />
        <StatCards />

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_19rem]">
          <div className="flex min-w-0 flex-col gap-6">
            <section aria-labelledby="performance-heading" className="flex flex-col gap-3">
              <div className="flex items-end justify-between gap-3 px-1">
                <div className="flex flex-col gap-0.5">
                  <h2 id="performance-heading" className="text-lg font-semibold tracking-tight">
                    Performance
                  </h2>
                  <p className="text-sm text-muted-foreground">Execution trends for your workspace</p>
                </div>
                <Link
                  href="/analytics"
                  className="hidden shrink-0 items-center gap-1 text-sm font-medium text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring sm:flex"
                >
                  View analytics
                  <ArrowRight className="size-3.5" aria-hidden />
                </Link>
              </div>
              <ActivityChart />
            </section>

            <div className="grid gap-6 lg:grid-cols-2">
              <MyTasksCard />
              <RecentWorkflowsCard />
            </div>

            <RecentActivityCard />
          </div>

          <aside aria-label="Shortcuts and plan" className="flex flex-col gap-4">
            <QuickActionsCard />
            <PlanCard />
            <UpgradePrompt
              variant="brand"
              title="Unlock the full power of Lumyn Flow"
              description="Get advanced automation, integrations and more."
              actionLabel="Upgrade to Pro"
            />
            <Link
              href="/templates"
              className={buttonVariants({ variant: 'outline', size: 'sm', className: 'w-full' })}
            >
              <Workflow aria-hidden />
              Browse templates
            </Link>
            <Link href="/workflows/new" className={buttonVariants({ size: 'sm', className: 'w-full' })}>
              <Plus aria-hidden />
              New workflow
            </Link>
          </aside>
        </div>
      </div>
    </div>
  )
}

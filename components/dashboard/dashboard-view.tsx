'use client'

import { UpgradePrompt } from '@/components/shared/upgrade-prompt'
import { ActivityChart } from './activity-chart'
import { DashboardHeader } from './dashboard-header'
import { HeroBanner } from './hero-banner'
import { MyTasksCard } from './my-tasks-card'
import { PlanCard } from './plan-card'
import { QuickActionsCard } from './quick-actions-card'
import { RecentActivityCard } from './recent-activity-card'
import { RecentWorkflowsCard } from './recent-workflows-card'
import { StatCards } from './stat-cards'

export function DashboardView() {
  return (
    <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8 xl:grid-cols-[minmax(0,1fr)_17rem]">
      <div className="flex min-w-0 flex-col gap-6">
        <DashboardHeader />
        <HeroBanner />
        <StatCards />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ActivityChart />
          </div>
          <MyTasksCard />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <RecentWorkflowsCard />
          <RecentActivityCard />
        </div>
      </div>

      <aside aria-label="Shortcuts and plan" className="flex flex-col gap-6">
        <QuickActionsCard />
        <UpgradePrompt
          variant="brand"
          title="Unlock the full power of Lumyn Flow"
          description="Get advanced automation, AI features and more."
          actionLabel="Upgrade to Pro"
        />
        <PlanCard />
      </aside>
    </div>
  )
}

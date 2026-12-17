import { ActivityChart } from '@/components/dashboard/activity-chart'
import { PageHeader } from '@/components/shared/page-header'

export default function AnalyticsPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Insights"
        title="Analytics"
        description="Workflow performance over time."
      />
      <ActivityChart />
    </div>
  )
}

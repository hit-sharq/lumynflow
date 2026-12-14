import { ActivityChart } from '@/components/dashboard/activity-chart'

export default function AnalyticsPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Analytics</h1>
        <p className="text-sm text-muted-foreground">Workflow performance over time.</p>
      </div>
      <ActivityChart />
    </div>
  )
}

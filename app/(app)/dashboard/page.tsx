import type { Metadata } from 'next'
import { DashboardView } from '@/components/dashboard/dashboard-view'

export const metadata: Metadata = {
  title: 'Overview | Lumyn Flow',
  description: 'Track workflows, tasks and form submissions across your workspace.',
}

export default function OverviewPage() {
  return <DashboardView />
}

export type DateRange = '7d' | '30d' | '90d'

export type AnalyticsPoint = {
  label: string
  executions: number
  completed: number
  tasksCreated: number
  tasksCompleted: number
  submissions: number
}

const REFERENCE_DAY_MS = Date.UTC(2026, 11, 11)
const DAY_MS = 24 * 60 * 60 * 1000

const RANGE_DAYS: Record<DateRange, number> = {
  '7d': 7,
  '30d': 30,
  '90d': 90,
}

const labelFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

export function getAnalyticsSeries(range: DateRange): AnalyticsPoint[] {
  const days = RANGE_DAYS[range]

  return Array.from({ length: days }, (_, index) => {
    const dayOffset = days - 1 - index
    const wave = Math.sin(index / 3) * 0.5 + 0.5
    const executions = Math.round(14 + wave * 10 + (index % 5) * 2)
    const completionFactor = 0.82 + 0.1 * Math.cos(index / 4)
    const completed = Math.min(executions, Math.round(executions * completionFactor))
    const tasksCreated = 3 + ((index * 7) % 5)
    const tasksCompleted = Math.min(tasksCreated, Math.round(tasksCreated * (0.6 + 0.35 * Math.cos(index / 6))))

    return {
      label: labelFormatter.format(new Date(REFERENCE_DAY_MS - dayOffset * DAY_MS)),
      executions,
      completed,
      tasksCreated,
      tasksCompleted,
      submissions: 2 + ((index * 3) % 6),
    }
  })
}

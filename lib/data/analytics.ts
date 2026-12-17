import prisma from '@/lib/db/prisma'

export type DateRange = '7d' | '30d' | '90d'

export type AnalyticsPoint = {
  label: string
  executions: number
  completed: number
  tasksCreated: number
  tasksCompleted: number
  submissions: number
}

const RANGE_DAYS: Record<DateRange, number> = {
  '7d': 7,
  '30d': 30,
  '90d': 90,
}

const labelFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

function startOfDay(date: Date): Date {
  const d = new Date(date)
  d.setUTCHours(0, 0, 0, 0)
  return d
}

export async function getAnalyticsSeries(range: DateRange): Promise<AnalyticsPoint[]> {
  const days = RANGE_DAYS[range]
  const now = new Date()
  const endDay = startOfDay(now)
  const startDay = new Date(endDay)
  startDay.setUTCDate(endDay.getUTCDate() - (days - 1))

  // Build date labels for each day in range
  const labels: string[] = []
  const dateMap = new Map<string, number>()
  for (let i = 0; i < days; i++) {
    const d = new Date(startDay)
    d.setUTCDate(startDay.getUTCDate() + i)
    const label = labelFormatter.format(d)
    labels.push(label)
    dateMap.set(label, i)
  }

  // Initialize data points
  const points: AnalyticsPoint[] = labels.map((label, index) => ({
    label,
    executions: 0,
    completed: 0,
    tasksCreated: 0,
    tasksCompleted: 0,
    submissions: 0,
  }))

  // Query workflow executions
  const executions = await prisma.workflowExecution.findMany({
    where: {
      startedAt: { gte: startDay, lte: endDay },
    },
    select: { startedAt: true, outcome: true },
  })

  for (const exec of executions) {
    const dayLabel = labelFormatter.format(exec.startedAt)
    const index = dateMap.get(dayLabel)
    if (index !== undefined) {
      points[index].executions += 1
      if (exec.outcome === 'completed') {
        points[index].completed += 1
      }
    }
  }

  // Query tasks
  const tasks = await prisma.task.findMany({
    where: {
      dueDate: { gte: startDay, lte: endDay },
    },
    select: { dueDate: true, status: true },
  })

  for (const task of tasks) {
    const dayLabel = labelFormatter.format(task.dueDate)
    const index = dateMap.get(dayLabel)
    if (index !== undefined) {
      points[index].tasksCreated += 1
      if (task.status === 'done') {
        points[index].tasksCompleted += 1
      }
    }
  }

  // Query submissions
  const submissions = await prisma.submission.findMany({
    where: {
      submittedAt: { gte: startDay, lte: endDay },
    },
    select: { submittedAt: true },
  })

  for (const sub of submissions) {
    const dayLabel = labelFormatter.format(sub.submittedAt)
    const index = dateMap.get(dayLabel)
    if (index !== undefined) {
      points[index].submissions += 1
    }
  }

  return points
}

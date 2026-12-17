'use client'

import { useCallback, useEffect, useState } from 'react'
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'
import { OptionSelect, type SelectOption } from '@/components/shared/option-select'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import type { AnalyticsPoint, DateRange } from '@/lib/data/analytics'

const RANGE_OPTIONS: SelectOption[] = [
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
]

const SERIES = [
  { key: 'executions', label: 'Executions', color: 'var(--chart-3)' },
  { key: 'completed', label: 'Completed', color: 'var(--chart-1)' },
  { key: 'tasksCreated', label: 'Tasks created', color: 'var(--chart-2)' },
  { key: 'submissions', label: 'Submissions', color: 'var(--chart-4)' },
] as const

type SeriesKey = (typeof SERIES)[number]['key']

const LEGEND_ITEMS = [
  { key: 'completed', label: 'Completed', dotClass: 'bg-chart-1' },
  { key: 'executions', label: 'Executions', dotClass: 'bg-chart-3' },
  { key: 'tasksCreated', label: 'Tasks created', dotClass: 'bg-chart-2' },
  { key: 'submissions', label: 'Submissions', dotClass: 'bg-chart-4' },
] as const

const CHART_CONFIG = Object.fromEntries(
  SERIES.map((series) => [series.key, { label: series.label, color: series.color }]),
) satisfies ChartConfig

export function ActivityChart() {
  const [range, setRange] = useState<DateRange>('30d')
  const [series, setSeries] = useState<AnalyticsPoint[]>([])
  const [loading, setLoading] = useState(false)

  const fetchSeries = useCallback(async (r: DateRange) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/analytics?range=${r}`, { cache: 'no-store', credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(`Failed to load analytics (${res.status}): ${body.error || res.statusText}`)
      }
      const data = await res.json()
      setSeries(data)
    } catch (error) {
      console.error('[analytics] failed to load series', error)
      setSeries([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchSeries(range)
  }, [range, fetchSeries])

  const totals = series.reduce(
    (acc, point) => ({
      executions: acc.executions + point.executions,
      completed: acc.completed + point.completed,
      tasksCreated: acc.tasksCreated + point.tasksCreated,
      submissions: acc.submissions + point.submissions,
    }),
    { executions: 0, completed: 0, tasksCreated: 0, submissions: 0 },
  )

  const completionRate = totals.executions === 0 ? 0 : Math.round((totals.completed / totals.executions) * 100)

  if (loading && series.length === 0) {
    return (
      <Card elevated className="dash-enter dash-card-hover h-full" data-guide="activity">
        <CardHeader className="flex-row items-start justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-1">
            <CardTitle>Workflow performance</CardTitle>
            <CardDescription>Loading analytics…</CardDescription>
          </div>
          <div className="w-36 shrink-0">
            <OptionSelect
              size="sm"
              label="Date range"
              options={RANGE_OPTIONS}
              value={range}
              onValueChange={(next) => setRange(next as DateRange)}
            />
          </div>
        </CardHeader>
        <div className="flex h-72 items-center justify-center text-muted-foreground">
          Loading data from your workspace…
        </div>
      </Card>
    )
  }

  return (
    <Card elevated className="dash-enter dash-card-hover h-full" data-guide="activity">
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <CardTitle>Workflow performance</CardTitle>
          <CardDescription>
            {totals.executions} executions · {completionRate}% completed
          </CardDescription>
        </div>
        <div className="w-36 shrink-0">
          <OptionSelect
            size="sm"
            label="Date range"
            options={RANGE_OPTIONS}
            value={range}
            onValueChange={(next) => setRange(next as DateRange)}
          />
        </div>
      </CardHeader>

      <div className="flex flex-col gap-3">
        <ul aria-label="Metric legend" className="flex flex-wrap items-center gap-x-4 gap-y-2 px-(--card-spacing)">
          {LEGEND_ITEMS.map((item) => (
            <li key={item.key} className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className={`size-2.5 rounded-full ${item.dotClass}`} aria-hidden />
              {item.label}
            </li>
          ))}
        </ul>

        <ChartContainer config={CHART_CONFIG} className="aspect-auto h-72 w-full px-(--card-spacing) pb-(--card-spacing)">
          <LineChart data={series} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={28}
              tick={{ fontSize: 11 }}
            />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} width={36} tick={{ fontSize: 11 }} />
            <ChartTooltip
              cursor={{ strokeDasharray: '3 3', stroke: 'var(--border)' }}
              content={<ChartTooltipContent indicator="dot" />}
            />
            {SERIES.map((entry) => (
              <Line
                key={entry.key}
                dataKey={entry.key}
                name={entry.label}
                type="monotone"
                stroke={entry.color}
                strokeWidth={entry.key === 'completed' ? 2.5 : 2}
                dot={false}
                activeDot={{ r: 3, strokeWidth: 0 }}
              />
            ))}
          </LineChart>
        </ChartContainer>

        <dl className="grid grid-cols-2 gap-2 border-t border-border/60 px-(--card-spacing) py-3 text-xs sm:grid-cols-4">
          <div className="flex flex-col gap-0.5">
            <dt className="text-muted-foreground">Executions</dt>
            <dd className="font-mono font-semibold tabular-nums">{totals.executions.toLocaleString()}</dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="text-muted-foreground">Completed</dt>
            <dd className="font-mono font-semibold tabular-nums">{totals.completed.toLocaleString()}</dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="text-muted-foreground">Tasks created</dt>
            <dd className="font-mono font-semibold tabular-nums">{totals.tasksCreated.toLocaleString()}</dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="text-muted-foreground">Submissions</dt>
            <dd className="font-mono font-semibold tabular-nums">{totals.submissions.toLocaleString()}</dd>
          </div>
        </dl>
      </div>
    </Card>
  )
}

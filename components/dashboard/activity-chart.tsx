'use client'

import { useMemo, useState } from 'react'
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'
import { OptionSelect, type SelectOption } from '@/components/shared/option-select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { type DateRange, getAnalyticsSeries } from '@/lib/data/analytics'

const RANGE_OPTIONS: SelectOption[] = [
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
]

const chartConfig = {
  started: { label: 'Started', color: 'var(--chart-3)' },
  completed: { label: 'Completed', color: 'var(--chart-1)' },
} satisfies ChartConfig

const LEGEND_ITEMS = [
  { key: 'completed', label: 'Completed', dotClass: 'bg-chart-1' },
  { key: 'started', label: 'Started', dotClass: 'bg-chart-3' },
] as const

export function ActivityChart() {
  const [range, setRange] = useState<DateRange>('30d')
  const series = useMemo(() => getAnalyticsSeries(range), [range])

  const totalExecutions = series.reduce((sum, point) => sum + point.executions, 0)
  const totalCompleted = series.reduce((sum, point) => sum + point.completed, 0)
  const completionRate = totalExecutions === 0 ? 0 : Math.round((totalCompleted / totalExecutions) * 100)

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <CardTitle>Workflow Performance</CardTitle>
          <CardDescription>
            {totalExecutions} executions · {completionRate}% completed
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
      <CardContent className="flex flex-col gap-4">
        <ul aria-label="Chart legend" className="flex items-center gap-4 text-xs text-muted-foreground">
          {LEGEND_ITEMS.map((item) => (
            <li key={item.key} className="flex items-center gap-2">
              <span className={`size-2.5 rounded-full ${item.dotClass}`} aria-hidden />
              {item.label}
            </li>
          ))}
        </ul>
        <ChartContainer config={chartConfig} className="aspect-auto h-64 w-full">
          <LineChart data={series} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} minTickGap={24} />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} width={32} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
            <Line
              dataKey="executions"
              name="started"
              type="monotone"
              stroke="var(--color-started)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="completed"
              type="monotone"
              stroke="var(--color-completed)"
              strokeWidth={2.5}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

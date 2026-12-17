import Link from 'next/link'
import { CalendarDays, Check, GitBranch } from 'lucide-react'
import { PillLink } from '@/components/marketing/pill-link'

const RUN_BARS = [38, 62, 46, 78, 55, 90, 68]
const HIGHLIGHTED_BAR_INDEX = 5
const RING_RADIUS = 46
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS
const STEPS_COMPLETE = 14
const STEPS_TOTAL = 20

export function HeroSection() {
  const ringOffset = RING_CIRCUMFERENCE * (1 - STEPS_COMPLETE / STEPS_TOTAL)

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative mx-auto grid w-full max-w-6xl items-center gap-12 overflow-visible px-4 pb-24 pt-10 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:pb-32"
    >
      <div aria-hidden className="dash-glow -left-24 top-0 size-72 bg-chart-1/40" />
      <div aria-hidden className="dash-glow right-0 top-1/3 size-80 bg-chart-3/30" />
      <div className="relative z-10 flex flex-col items-start gap-6">
        <h1
          id="hero-heading"
          className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl"
        >
          Automate your workflows and scale delivery
        </h1>
        <p className="max-w-md text-pretty text-lg leading-relaxed text-white/75">
          Lumyn Flow connects approvals, tasks and operations in one workspace, so work keeps moving without manual follow-up.
        </p>
        <PillLink href="/sign-up">Get started free</PillLink>
        <Link
          href="#how-it-works"
          className="text-sm font-medium text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
        >
          See how it works
        </Link>
        <p className="max-w-md text-sm leading-relaxed text-white/60">
          Built for anyone leading a team — from a single operator to a growing organisation. Free plan
          includes 2 workflows and 50 executions each month.
        </p>
      </div>

      <div className="relative mx-auto mt-16 w-full max-w-md px-4 pb-10 sm:px-6 lg:mx-0 lg:mt-0 lg:max-w-2xl lg:px-0 lg:pb-24">
        <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-2xl shadow-black/30 backdrop-blur-sm lg:mx-auto lg:max-w-sm">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span aria-hidden className="size-2.5 rounded-full bg-red-400/80" />
            <span aria-hidden className="size-2.5 rounded-full bg-amber-300/80" />
            <span aria-hidden className="size-2.5 rounded-full bg-emerald-400/80" />
            <p className="ml-2 truncate text-xs font-medium text-white/60">Leave request approval</p>
          </div>

          <div className="space-y-3 p-4">
            <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-chart-3/20 text-chart-3">
                <GitBranch aria-hidden className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-white">Leave form submitted</p>
                <p className="text-xs text-white/50">Trigger · Priya Nair</p>
              </div>
              <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                Ran
              </span>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-chart-1/20 text-chart-3">
                <Check aria-hidden className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-white">Manager review</p>
                <p className="text-xs text-white/50">Approval · Daniel Okafor</p>
              </div>
              <span className="rounded-full bg-chart-3/15 px-2 py-0.5 text-[11px] font-medium text-chart-3">
                Waiting
              </span>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-warning/20 text-warning-foreground">
                <CalendarDays aria-hidden className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-white">Notify employee</p>
                <p className="text-xs text-white/50">Action · calendar + email</p>
              </div>
              <span className="rounded-full bg-muted-foreground/15 px-2 py-0.5 text-[11px] font-medium text-white/60">
                Queued
              </span>
            </div>
          </div>
        </div>

        <div className="dash-card-hover absolute -top-20 right-0 hidden w-48 rounded-2xl border border-border bg-card/95 p-4 text-card-foreground shadow-xl backdrop-blur sm:block">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold">Workflow runs</p>
            <p className="text-sm text-muted-foreground">This week</p>
          </div>
          <div className="mt-4 flex h-28 items-end gap-2">
            {RUN_BARS.map((height, index) => (
              <span
                key={index}
                aria-hidden
                className={`flex-1 rounded-sm ${index === HIGHLIGHTED_BAR_INDEX ? 'bg-chart-1' : 'bg-chart-3/60'}`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>

        <div className="dash-card-hover absolute -left-12 top-16 hidden w-28 flex-col items-center gap-1 rounded-2xl border border-border bg-card/95 px-3 py-4 text-center text-card-foreground shadow-xl backdrop-blur sm:flex">
          <CalendarDays aria-hidden className="size-4 text-chart-1" />
          <p className="text-3xl font-semibold leading-none">23</p>
          <p className="text-sm uppercase tracking-widest text-muted-foreground">Jun</p>
          <p className="mt-1 text-sm font-medium">4 approvals due</p>
        </div>

        <div className="dash-card-hover absolute -bottom-14 left-8 hidden w-44 rounded-2xl bg-foreground p-4 text-background shadow-xl sm:block">
          <p className="text-sm font-semibold">Steps complete</p>
          <div className="relative mx-auto mt-3 size-28">
            <svg viewBox="0 0 120 120" aria-hidden className="size-full -rotate-90">
              <circle
                cx="60"
                cy="60"
                r={RING_RADIUS}
                fill="none"
                strokeWidth="10"
                className="stroke-background/15"
              />
              <circle
                cx="60"
                cy="60"
                r={RING_RADIUS}
                fill="none"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={ringOffset}
                className="stroke-chart-3"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-xl font-semibold">{STEPS_COMPLETE}</p>
              <p className="text-sm text-background/70">of {STEPS_TOTAL}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

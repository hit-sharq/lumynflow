import { ArrowRight, ArrowUpRight, Workflow } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { buttonVariants } from '@/components/ui/button'
import { CURRENT_USER_ID } from '@/lib/constants'
import { useCurrentUser } from '@/components/shared/use-current-user'
import { getInitials } from '@/lib/format'
import { useMembers, useNotifications, useTasks, useWorkflows } from '@/lib/store'
import { cn } from '@/lib/utils'

const GLOW_B = 'bg-info/50'

export function HeroBanner() {
  const { members } = useMembers()
  const { workflows } = useWorkflows()
  const { tasks } = useTasks()
  const { notifications } = useNotifications()
  const { userId } = useCurrentUser()
  const currentUserId = userId ?? CURRENT_USER_ID
  const [noticeDismissed, setNoticeDismissed] = useState(false)

  const firstName = members.find((member) => member.id === currentUserId)?.name.split(' ')[0] ?? 'there'
  const ownerCount = workflows.filter((workflow) => workflow.ownerId === currentUserId).length
  const activeCount = workflows.filter((workflow) => workflow.status === 'active').length
  const openTasks = tasks.filter((task) => task.assigneeId === currentUserId && task.status !== 'done').length
  const unread = notifications.filter((notification) => !notification.read).length

  const pausePercent = workflows.length === 0 ? 0 : Math.round(((activeCount + ownerCount) / (workflows.length * 2)) * 100)

  return (
    <section
      aria-labelledby="hero-title"
      data-guide="hero"
      className="relative isolate flex flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-linear-to-br from-brand to-sidebar text-brand-foreground shadow-lg shadow-brand/10 lg:flex-row"
    >
      <div aria-hidden className="dash-grid absolute inset-0 animate-[dash-fade-in_0.8s_ease-out] opacity-60" />
      <div aria-hidden className="dash-sheen absolute inset-0" />
      <div aria-hidden className="dash-glow absolute -left-24 -top-24 size-72 bg-brand/70" style={{ background: 'color-mix(in oklch, var(--brand) 60%, transparent)' }} />
      <div aria-hidden className={cn('dash-glow absolute -bottom-32 right-10 size-80', GLOW_B)} />

      <div className="relative z-10 flex flex-col justify-between gap-8 p-6 sm:p-10 lg:flex-row lg:items-center lg:p-14">
        <div className="flex max-w-2xl flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-foreground/15 px-3 py-1 text-xs font-medium tracking-wide backdrop-blur-sm">
              <Workflow className="size-3.5" aria-hidden />
              Live workspace overview
            </span>
            {!noticeDismissed && unread > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-foreground/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                <span aria-hidden className="size-1.5 rounded-full bg-emerald-300" />
                {unread} new notification{unread === 1 ? '' : 's'}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-brand-foreground/75">Welcome back, {firstName}</p>
            <h2 id="hero-title" className="max-w-xl text-balance text-3xl leading-[1.1] font-semibold tracking-tight sm:text-4xl xl:text-[2.6rem]">
              {workflows.length > 0
                ? `Your team is running ${activeCount} of ${workflows.length} workflow${workflows.length === 1 ? '' : 's'} — keep momentum today.`
                : 'Ready to automate your first workflow?'}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-pretty text-brand-foreground/75 sm:text-base">
              Here&apos;s how your workspace is moving: {activeCount} active workflows, {openTasks} tasks waiting on you
              and {ownerCount} owned by you.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/templates"
              className={buttonVariants({ size: 'lg', className: 'bg-brand-foreground text-sidebar shadow-sm hover:bg-brand-foreground/90' })}
            >
              <Workflow aria-hidden className="size-4" />
              Browse templates
              <ArrowRight aria-hidden className="size-4" />
            </Link>
            <Link
              href="/workflows/new"
              className={buttonVariants({
                size: 'lg',
                variant: 'outline',
                className:
                  'border-brand-foreground/25 bg-transparent text-brand-foreground hover:bg-brand-foreground/10 hover:text-brand-foreground',
              })}
            >
              <ArrowUpRight aria-hidden className="size-4" />
              Create a workflow
            </Link>
          </div>
        </div>

        <div className="relative flex shrink-0 flex-col gap-3 lg:items-end" aria-hidden>
          <div className="dash-float flex w-full flex-col gap-4 rounded-3xl border border-brand-foreground/20 bg-brand-foreground/10 p-5 backdrop-blur-md sm:w-72">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold tracking-wider text-brand-foreground/70 uppercase">Active now</p>
              <span className="size-2.5 rounded-full bg-emerald-300 shadow-[0_0_0_4px_rgba(255,255,255,0.15)]" />
            </div>
            <p className="text-4xl font-semibold tabular-nums leading-none">{activeCount}</p>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs text-brand-foreground/80">
                <span>Workflow activity</span>
                <span className="font-mono tabular-nums">{pausePercent}%</span>
              </div>
              <div className="dash-progress bg-brand-foreground/20">
                <span className="bg-brand-foreground" style={{ width: `${pausePercent}%` }} />
              </div>
            </div>
            <div className="flex items-center gap-2 border-t border-brand-foreground/15 pt-3 text-xs text-brand-foreground/75">
              <span className="dash-avatar bg-brand-foreground/20 text-brand-foreground" style={{ fontSize: '0.625rem' }}>
                {getInitials(members.find((member) => member.id === currentUserId)?.name ?? 'U')}
              </span>
              <span>
                {members.find((member) => member.id === currentUserId)?.name.split(' ')[0] ?? 'You'} · workspace
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

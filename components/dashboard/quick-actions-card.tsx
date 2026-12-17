import { FileText, ListChecks, Play, UsersRound, ArrowRight, type LucideIcon } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type QuickAction = {
  href: string
  label: string
  hint: string
  icon: LucideIcon
  primary?: boolean
}

const QUICK_ACTIONS: QuickAction[] = [
  { href: '/workflows/new', label: 'Create workflow', hint: 'From a template or a prompt', icon: Play, primary: true },
  { href: '/forms', label: 'Build form', hint: 'Collect requests and claims', icon: FileText },
  { href: '/tasks', label: 'Add task', hint: 'Assign work to your team', icon: ListChecks },
  { href: '/team', label: 'Invite team', hint: 'Bring people into the workspace', icon: UsersRound },
]

const ACTION_BASE_CLASSES =
  'group flex h-11 items-center gap-3 rounded-lg border px-3 text-sm font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px'

export function QuickActionsCard() {
  return (
    <Card elevated className="dash-enter dash-card-hover" data-guide="actions">
      <CardHeader>
        <CardTitle>Quick actions</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <nav aria-label="Quick actions">
          <ul className="flex flex-col gap-2">
            {QUICK_ACTIONS.map((action) => {
              const Icon = action.icon
              return (
                <li key={action.href}>
                  <Link
                    href={action.href}
                    className={cn(
                      ACTION_BASE_CLASSES,
                      action.primary
                        ? 'border-transparent bg-brand text-brand-foreground shadow-sm hover:bg-brand/90'
                        : 'border-border bg-card hover:border-brand/30 hover:bg-muted hover:text-foreground',
                    )}
                  >
                    <Icon
                      className={cn(
                        'size-4 shrink-0 transition-transform group-hover:scale-105',
                        action.primary ? 'text-brand-foreground/80' : 'text-muted-foreground group-hover:text-foreground',
                      )}
                      aria-hidden
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block leading-tight">{action.label}</span>
                      <span
                        className={cn(
                          'block truncate text-xs font-normal',
                          action.primary ? 'text-brand-foreground/70' : 'text-muted-foreground',
                        )}
                      >
                        {action.hint}
                      </span>
                    </span>
                    <ArrowRight
                      className={cn(
                        'size-4 shrink-0 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100',
                        action.primary ? 'text-brand-foreground/70' : 'text-muted-foreground',
                      )}
                      aria-hidden
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </CardContent>
    </Card>
  )
}

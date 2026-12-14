import { FileText, ListChecks, Play, UsersRound, type LucideIcon } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type QuickAction = {
  href: string
  label: string
  icon: LucideIcon
  primary?: boolean
}

const QUICK_ACTIONS: QuickAction[] = [
  { href: '/workflows/new', label: 'Create workflow', icon: Play, primary: true },
  { href: '/forms', label: 'Build form', icon: FileText },
  { href: '/tasks', label: 'Add task', icon: ListChecks },
  { href: '/team', label: 'Invite team', icon: UsersRound },
]

const ACTION_BASE_CLASSES =
  'flex h-10 items-center gap-3 rounded-lg border px-3 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function QuickActionsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick actions</CardTitle>
      </CardHeader>
      <CardContent>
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
                        ? 'border-transparent bg-brand text-brand-foreground hover:bg-brand/90'
                        : 'border-border bg-card hover:bg-muted',
                    )}
                  >
                    <Icon className="size-4 shrink-0" aria-hidden />
                    {action.label}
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

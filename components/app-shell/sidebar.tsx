'use client'

import { PanelLeftClose, PanelLeftOpen, Zap } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { UpgradePrompt } from '@/components/shared/upgrade-prompt'
import { useTasks } from '@/lib/store'
import { cn } from '@/lib/utils'
import { isNavItemActive, NAV_SECTIONS, type NavBadge } from './nav-config'
import { WorkspaceSwitcher } from './workspace-switcher'

type SidebarProps = {
  collapsed?: boolean
  onToggleCollapsed?: () => void
  onNavigate?: () => void
}

function getBadgeLabel(badge: NavBadge, openTaskCount: number) {
  return badge === 'tasks' ? String(openTaskCount) : 'New'
}

export function Sidebar({ collapsed = false, onToggleCollapsed, onNavigate }: SidebarProps) {
  const pathname = usePathname()
  const { tasks } = useTasks()
  const openTaskCount = tasks.filter((task) => task.status !== 'done').length

  return (
    <div className="flex h-full flex-col">
      <div className={cn('flex shrink-0 items-center gap-3 px-4 pt-5 pb-4', collapsed && 'justify-center px-0')}>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
          <Zap className="size-4" aria-hidden />
        </span>
        {!collapsed && (
          <div className="flex min-w-0 flex-col">
            <span className="text-[15px] font-semibold tracking-tight">Lumyn Flow</span>
            <span className="text-xs leading-snug text-sidebar-foreground/55">Automate. Organise. Grow.</span>
          </div>
        )}
        {onToggleCollapsed && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onToggleCollapsed}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={cn(
              'ml-auto text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
              collapsed && 'absolute top-[4.5rem] left-1/2 -translate-x-1/2 ml-0',
            )}
          >
            {collapsed ? <PanelLeftOpen aria-hidden /> : <PanelLeftClose aria-hidden />}
          </Button>
        )}
      </div>

      <div className={cn('shrink-0 px-3 pb-2', collapsed && 'px-2 pt-8')}>
        <WorkspaceSwitcher collapsed={collapsed} />
      </div>

      <nav aria-label="Main navigation" className="flex-1 overflow-y-auto px-3 pb-4">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label} className="mt-4 first:mt-2">
            {collapsed ? (
              <div className="mx-auto mb-2 h-px w-6 bg-sidebar-border" aria-hidden />
            ) : (
              <p className="px-2.5 pb-1.5 text-xs font-medium text-sidebar-foreground/50">{section.label}</p>
            )}
            <ul className="flex flex-col gap-0.5">
              {section.items.map((item) => {
                const active = isNavItemActive(item.href, pathname)
                const Icon = item.icon
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? 'page' : undefined}
                      aria-label={collapsed ? item.label : undefined}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        'flex h-9 items-center gap-3 rounded-lg px-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring',
                        active
                          ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-sm'
                          : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground',
                        collapsed && 'justify-center px-0',
                      )}
                    >
                      <Icon className="size-4 shrink-0" aria-hidden />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                      {!collapsed && item.badge && (
                        <span
                          className={cn(
                            'ml-auto rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums',
                            active
                              ? 'bg-sidebar-primary-foreground/20 text-sidebar-primary-foreground'
                              : 'bg-sidebar-accent text-sidebar-accent-foreground',
                          )}
                        >
                          {getBadgeLabel(item.badge, openTaskCount)}
                        </span>
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {!collapsed && (
        <div className="flex shrink-0 flex-col gap-3 border-t border-sidebar-border px-3 py-4">
          <UpgradePrompt
            variant="sidebar"
            title="Upgrade to Pro"
            description="Unlock advanced features and higher limits."
            actionLabel="Upgrade now"
          />
          <p className="px-1 text-xs text-sidebar-foreground/55">Built by Lumyn Technologies</p>
        </div>
      )}
    </div>
  )
}

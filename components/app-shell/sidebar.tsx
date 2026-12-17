'use client'

import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useTasks } from '@/lib/store'
import { useIsAdmin } from '@/components/shared/use-is-admin'
import { cn } from '@/lib/utils'
import { isNavItemActive, NAV_SECTIONS, type NavBadge } from './nav-config'
import { WorkspaceSwitcher } from './workspace-switcher'
import { BrandGlyph } from '@/components/marketing/brand-glyph'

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
  const isAdminRole = useIsAdmin()
  const openTaskCount = tasks.filter((task) => task.status !== 'done').length

  return (
    <div className="flex h-full flex-col">
      <div
        className={cn(
          'flex shrink-0 items-center gap-3 px-4 pt-5 pb-4',
          collapsed && 'flex-col px-2 pt-6',
        )}
      >
        <div className={cn('flex min-w-0 items-center gap-3', collapsed && 'justify-center')}>
          <span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl shadow-lg shadow-brand/25 ring-1 ring-white/10">
            <BrandGlyph className="size-10 rounded-xl" />
            <span aria-hidden className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-sidebar bg-success" />
          </span>
          {!collapsed && (
            <div className="flex min-w-0 flex-col">
              <span className="text-[15px] font-semibold tracking-tight">Lumyn Flow</span>
              <span className="text-xs leading-snug text-sidebar-foreground/50">Automate. Organise. Grow.</span>
            </div>
          )}
        </div>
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
        {NAV_SECTIONS.filter((section) => !section.adminOnly || isAdminRole).map((section) => (
          <div key={section.label} className="mt-4 first:mt-2">
            {collapsed ? (
              <div className="mx-auto mb-2 h-px w-6 bg-sidebar-border" aria-hidden />
            ) : (
              <p className="px-2.5 pb-1.5 text-[11px] font-semibold tracking-wider text-sidebar-foreground/40 uppercase">
                {section.label}
              </p>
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
                        'group relative flex h-9 items-center gap-3 rounded-lg px-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring',
                        active
                          ? 'bg-linear-to-r from-sidebar-primary to-brand text-sidebar-primary-foreground shadow-md shadow-brand/25'
                          : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground',
                        collapsed && 'justify-center px-0',
                      )}
                    >
                      {active && (
                        <span
                          aria-hidden
                          className={cn(
                            'absolute top-1/2 size-1 -translate-y-1/2 rounded-full bg-brand',
                            collapsed ? '-left-1' : '-left-3',
                          )}
                        />
                      )}
                      <Icon
                        className={cn(
                          'size-4 shrink-0 transition-transform group-hover:scale-105',
                          active ? 'text-sidebar-primary-foreground' : 'text-sidebar-foreground/60 group-hover:text-sidebar-accent-foreground',
                        )}
                        aria-hidden
                      />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                      {!collapsed && item.badge && (
                        <span
                          className={cn(
                            'ml-auto rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums',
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
        <div className="mt-auto flex shrink-0 flex-col gap-3 border-t border-sidebar-border/70 px-2 pt-4">
          <Link
            href="/billing"
            className="group flex items-center gap-2.5 rounded-xl border border-sidebar-border/70 bg-linear-to-br from-sidebar-accent to-sidebar px-2.5 py-2.5 transition-all hover:border-sidebar-ring/60 hover:shadow-md focus-visible:ring-2 focus-visible:ring-sidebar-ring outline-none"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground transition-transform group-hover:scale-105">
              <BrandGlyph className="size-6 rounded-md" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-sm font-medium">Upgrade to Pro</span>
              <span className="truncate text-xs text-sidebar-foreground/55">
                Unlock advanced features
              </span>
            </span>
            <span className="size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
          </Link>
          <p className="px-1 text-[11px] text-sidebar-foreground/40">Built by Lumyn Technologies</p>
        </div>
      )}
    </div>
  )
}

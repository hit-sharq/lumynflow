import {
  BarChart3,
  Contact,
  CreditCard,
  FileText,
  Inbox,
  LayoutDashboard,
  LifeBuoy,
  ListChecks,
  Plug,
  Settings,
  Sparkles,
  UsersRound,
  Workflow,
  type LucideIcon,
} from 'lucide-react'

export type NavBadge = 'tasks' | 'new'

export type NavItem = {
  href: string
  label: string
  icon: LucideIcon
  badge?: NavBadge
}

export type NavSection = {
  label: string
  items: NavItem[]
}

export const NAV_SECTIONS: NavSection[] = [
  {
    label: 'Workspace',
    items: [
      { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
      { href: '/workflows', label: 'Workflows', icon: Workflow },
      { href: '/tasks', label: 'Tasks', icon: ListChecks, badge: 'tasks' },
      { href: '/forms', label: 'Forms', icon: FileText },
      { href: '/submissions', label: 'Submissions', icon: Inbox },
      { href: '/customers', label: 'Customers', icon: Contact },
      { href: '/team', label: 'Team', icon: UsersRound },
    ],
  },
  {
    label: 'Management',
    items: [
      { href: '/analytics', label: 'Analytics', icon: BarChart3 },
      { href: '/integrations', label: 'Integrations', icon: Plug },
      { href: '/ai-assistant', label: 'AI Assistant', icon: Sparkles, badge: 'new' },
    ],
  },
  {
    label: 'Settings',
    items: [
      { href: '/settings', label: 'Workspace Settings', icon: Settings },
      { href: '/billing', label: 'Billing', icon: CreditCard },
      { href: '/help', label: 'Help & Support', icon: LifeBuoy },
    ],
  },
]

export const ALL_NAV_ITEMS = NAV_SECTIONS.flatMap((section) => section.items)

export function isNavItemActive(href: string, pathname: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function findNavItem(pathname: string) {
  return ALL_NAV_ITEMS.filter((item) => isNavItemActive(item.href, pathname)).sort(
    (a, b) => b.href.length - a.href.length,
  )[0]
}

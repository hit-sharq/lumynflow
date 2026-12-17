import {
  BarChart3,
  Building2,
  Contact,
  CreditCard,
  FileText,
  Inbox,
  LayoutDashboard,
  LifeBuoy,
  ListChecks,
  Plug,
  Rss,
  Settings,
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
  /** Sections only visible to admins (owner/admin roles). */
  adminOnly?: boolean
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
      { href: '/templates', label: 'Templates', icon: Workflow, badge: 'new' },
      { href: '/blog', label: 'Blog', icon: Rss },
    ],
  },
  {
    label: 'Admin',
    adminOnly: true,
    items: [
      { href: '/admin', label: 'Admin overview', icon: LayoutDashboard },
      { href: '/admin/workspaces', label: 'Workspaces', icon: Building2 },
      { href: '/admin/pricing', label: 'Pricing', icon: CreditCard },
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

'use client'

import { Menu } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { findNavItem } from './nav-config'
import { GlobalSearch } from './global-search'
import { NotificationsMenu } from './notifications-menu'
import { UserMenu } from './user-menu'

export function TopBar({ onOpenNavigation }: { onOpenNavigation: () => void }) {
  const pathname = usePathname()
  const currentLabel = findNavItem(pathname)?.label ?? 'Overview'

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b border-border bg-background/90 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/75 sm:gap-3 lg:px-8">
      <Button variant="ghost" size="icon" className="shrink-0 lg:hidden" onClick={onOpenNavigation} aria-label="Open navigation">
        <Menu aria-hidden />
      </Button>

      <div className="hidden min-w-0 items-baseline gap-2 md:flex">
        <span className="text-sm text-muted-foreground">Lumyn Flow</span>
        <span className="text-muted-foreground/50" aria-hidden>
          /
        </span>
        <span className="truncate text-sm font-medium">{currentLabel}</span>
      </div>

      <GlobalSearch className="min-w-0 flex-1 md:ml-auto md:max-w-sm md:flex-none md:w-80" />

      <div className="flex shrink-0 items-center gap-1">
        <NotificationsMenu />
        <UserMenu />
      </div>
    </header>
  )
}

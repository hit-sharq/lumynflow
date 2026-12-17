'use client'

import Link from 'next/link'
import { ChevronRight, Menu } from 'lucide-react'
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
    <header className="sticky top-0 z-20 flex h-16 items-center gap-2 border-b border-border/70 bg-background/80 px-3 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70 sm:gap-3 lg:px-8">
      <Button
        variant="ghost"
        size="icon"
        className="shrink-0 lg:hidden"
        onClick={onOpenNavigation}
        aria-label="Open navigation"
      >
        <Menu aria-hidden />
      </Button>

      <div className="hidden min-w-0 items-center gap-2 md:flex">
        <Link
          href="/dashboard"
          className="rounded-md text-sm font-semibold tracking-tight outline-none transition-colors hover:text-brand focus-visible:ring-2 focus-visible:ring-ring"
        >
          Lumyn Flow
        </Link>
        <ChevronRight className="size-3.5 text-muted-foreground/40" aria-hidden />
        <span className="truncate text-sm text-muted-foreground" aria-current="page">
          {currentLabel}
        </span>
      </div>

      <div className="ml-auto hidden min-w-0 flex-1 justify-end md:flex lg:pl-6">
        <GlobalSearch className="w-full max-w-sm" />
      </div>

      <div className="flex shrink-0 items-center gap-0.5 md:gap-1">
        <NotificationsMenu />
        <UserMenu />
      </div>
    </header>
  )
}

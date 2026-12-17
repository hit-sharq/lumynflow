'use client'

import { CreditCard, LifeBuoy, LogOut, Monitor, Moon, Settings, Sun } from 'lucide-react'
import Link from 'next/link'
import { useClerk, useUser } from '@clerk/nextjs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { CURRENT_USER_ID } from '@/lib/constants'
import { getInitials } from '@/lib/format'
import { useMembers } from '@/lib/store'
import { useCurrentUser } from '@/components/shared/use-current-user'
import { useTheme } from '@/components/shared/use-theme'

export function UserMenu() {
  const { signOut } = useClerk()
  const { user } = useUser()
  const { members } = useMembers()
  const { userId } = useCurrentUser()
  const { theme, setTheme } = useTheme()
  const memberRecord =
    members.find((member) => member.id === (userId ?? CURRENT_USER_ID)) ?? members[0]

  const name = user?.fullName ?? user?.firstName ?? memberRecord?.name
  const email =
    user?.primaryEmailAddress?.emailAddress ?? memberRecord?.email

  if (!name || !email) return null

  const handleSignOut = async () => {
    await signOut({ redirectUrl: '/sign-in' })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" className="rounded-full" aria-label={`Account menu for ${name}`} />}
      >
        <Avatar className="size-7">
          {user?.imageUrl && <AvatarImage src={user.imageUrl} alt={name} />}
          <AvatarFallback className="bg-primary text-xs text-primary-foreground">
            {getInitials(name)}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col gap-0.5 py-2">
            <span className="text-sm font-medium text-foreground">{name}</span>
            <span className="truncate text-xs font-normal">{email}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/settings" />}>
          <Settings aria-hidden />
          Workspace settings
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/billing" />}>
          <CreditCard aria-hidden />
          Billing
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/help" />}>
          <LifeBuoy aria-hidden />
          Help &amp; support
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() => setTheme('light')}
            className={theme === 'light' ? 'text-brand' : ''}
          >
            <Sun aria-hidden />
            Light
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => setTheme('dark')}
            className={theme === 'dark' ? 'text-brand' : ''}
          >
            <Moon aria-hidden />
            Dark
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => setTheme('system')}
            className={theme === 'system' ? 'text-brand' : ''}
          >
            <Monitor aria-hidden />
            System
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleSignOut}>
          <LogOut aria-hidden />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

'use client'

import { CreditCard, LifeBuoy, LogOut, Settings } from 'lucide-react'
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

export function UserMenu() {
  const { signOut } = useClerk()
  const { user } = useUser()
  const { members } = useMembers()
  const memberRecord = members.find((member) => member.id === CURRENT_USER_ID) ?? members[0]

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
        <DropdownMenuItem onClick={handleSignOut}>
          <LogOut aria-hidden />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

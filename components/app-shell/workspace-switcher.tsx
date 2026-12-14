'use client'

import { Check, ChevronsUpDown } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { getInitials } from '@/lib/format'
import { useWorkspaces } from '@/lib/store'
import { cn } from '@/lib/utils'

export function WorkspaceSwitcher({ collapsed = false }: { collapsed?: boolean }) {
  const { workspaces, workspace, switchWorkspace } = useWorkspaces()

  if (!workspace) return null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            aria-label={`Workspace: ${workspace.name}. Switch workspace`}
            className={cn(
              'flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors outline-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring',
              collapsed ? 'justify-center p-1' : 'bg-sidebar-accent/40',
            )}
          />
        }
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-sidebar-foreground/15 text-xs font-semibold text-sidebar-foreground">
          {getInitials(workspace.name)}
        </span>
        {!collapsed && (
          <>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">{workspace.name}</span>
              <span className="block truncate text-xs text-sidebar-foreground/60">{workspace.plan} plan</span>
            </span>
            <ChevronsUpDown className="size-4 shrink-0 text-sidebar-foreground/60" aria-hidden />
          </>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" side={collapsed ? 'right' : 'bottom'} className="w-64">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
          {workspaces.map((item) => (
            <DropdownMenuItem key={item.id} onClick={() => switchWorkspace(item.id)}>
              <span className="flex-1 truncate">{item.name}</span>
              {item.id === workspace.id && <Check className="size-4" aria-label="Current workspace" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-muted-foreground">
          Plan: {workspace.plan} · {workspace.timezone}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { OptionSelect } from '@/components/shared/option-select'
import { useWorkspaces } from '@/lib/store'

export default function SettingsPage() {
  const { workspaces, workspace, switchWorkspace, updateWorkspace } = useWorkspaces()
  const [name, setName] = useState(workspace?.name ?? '')
  const [timezone, setTimezone] = useState(workspace?.timezone ?? '')

  const planOptions = ['Starter', 'Growth', 'Scale']

  if (!workspace) return null

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your workspace.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Workspace</CardTitle>
          <CardDescription>Switch between workspaces.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <OptionSelect
            label="Workspace"
            options={workspaces.map((w) => ({ value: w.id, label: w.name }))}
            value={workspace.id}
            onValueChange={switchWorkspace}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Workspace details</CardTitle>
          <CardDescription>Update the current workspace name and timezone.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="ws-name">Name</Label>
            <Input id="ws-name" value={name} onChange={(event) => setName(event.target.value)} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="ws-timezone">Timezone</Label>
            <Input id="ws-timezone" value={timezone} onChange={(event) => setTimezone(event.target.value)} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="ws-plan">Plan</Label>
            <select
              id="ws-plan"
              className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm"
              value={workspace.plan}
              onChange={(event) => updateWorkspace({ plan: event.target.value })}
            >
              {planOptions.map((plan) => (
                <option key={plan} value={plan}>{plan}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="ws-name-2">Update name</Label>
            <button
              type="button"
              className="w-fit rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/80"
              onClick={() => updateWorkspace({ name, timezone })}
            >
              Save
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useMembers } from '@/lib/store'
import { ROLE_DESCRIPTIONS, ROLE_LABELS } from '@/lib/format'
import type { Role } from '@/lib/types'

const ROLES: Role[] = ['owner', 'admin', 'member', 'viewer']

export default function TeamPage() {
  const { members, inviteMember, updateMemberRole } = useMembers()
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<Role>('member')

  const handleInvite = (event: React.FormEvent) => {
    event.preventDefault()
    if (!email.trim()) return
    inviteMember(email.trim(), role)
    setEmail('')
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Team</h1>
        <p className="text-sm text-muted-foreground">Manage members and their roles.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Invite member</CardTitle>
          <CardDescription>Add someone to the workspace.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleInvite} className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex flex-1 flex-col gap-2">
              <Label htmlFor="invite-email">Email</Label>
              <Input id="invite-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="person@company.com" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="invite-role">Role</Label>
              <select id="invite-role" className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm" value={role} onChange={(event) => setRole(event.target.value as Role)}>
                {ROLES.map((option) => (
                  <option key={option} value={option}>{ROLE_LABELS[option]}</option>
                ))}
              </select>
            </div>
            <Button type="submit">Invite</Button>
          </form>
        </CardContent>
      </Card>

      {members.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-sm text-muted-foreground">No members yet.</CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {members.map((member) => (
            <Card key={member.id}>
              <CardHeader className="flex-row items-start justify-between gap-4">
                <div className="flex min-w-0 flex-col gap-1">
                  <CardTitle>{member.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{member.email}</p>
                  <p className="text-sm text-muted-foreground">{member.title}</p>
                </div>
                <Badge variant="outline">{member.status === 'invited' ? 'Invited' : 'Active'}</Badge>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <div className="flex flex-wrap gap-2">
                  {ROLES.map((option) => (
                    <button
                      key={option}
                      onClick={() => updateMemberRole(member.id, option)}
                      className={
                        option === member.role
                          ? 'rounded-full bg-brand px-3 py-1 text-xs font-medium text-brand-foreground'
                          : 'rounded-full border border-border px-3 py-1 text-xs font-medium hover:bg-muted'
                      }
                    >
                      {ROLE_LABELS[option]}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">{ROLE_DESCRIPTIONS[member.role]}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

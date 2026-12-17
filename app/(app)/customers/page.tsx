'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useCustomers } from '@/lib/store'
import { useMembers } from '@/lib/store'
import { PageHeader } from '@/components/shared/page-header'
import { CUSTOMER_STATUS_LABELS, formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Customer } from '@/lib/types'

export default function CustomersPage() {
  const { customers, addCustomer } = useCustomers()
  const { members } = useMembers()
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'lead' | 'active' | 'churned'>('lead')
  const [annualValue, setAnnualValue] = useState('0')
  const [ownerId, setOwnerId] = useState('')

  const handleAdd = (event: React.FormEvent) => {
    event.preventDefault()
    if (!name.trim() || !company.trim() || !email.trim()) return
    addCustomer({
      name: name.trim(),
      company: company.trim(),
      email: email.trim(),
      status,
      annualValue: Number(annualValue) || 0,
      ownerId: ownerId || members[0]?.id || '',
    })
    setName('')
    setCompany('')
    setEmail('')
    setAnnualValue('0')
    setOwnerId('')
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="CRM"
        title="Customers"
        description="Manage customer records and their value."
      />

      <Card>
        <CardHeader>
          <CardTitle>Add customer</CardTitle>
          <CardDescription>Create a customer record.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAdd} className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="cu-name">Name</Label>
                <Input id="cu-name" value={name} onChange={(event) => setName(event.target.value)} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="cu-company">Company</Label>
                <Input id="cu-company" value={company} onChange={(event) => setCompany(event.target.value)} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="cu-email">Email</Label>
                <Input id="cu-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="cu-status">Status</Label>
                <select id="cu-status" className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm" value={status} onChange={(event) => setStatus(event.target.value as typeof status)}>
                  <option value="lead">Lead</option>
                  <option value="active">Active</option>
                  <option value="churned">Churned</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="cu-value">Annual value (USD)</Label>
                <Input id="cu-value" type="number" min="0" value={annualValue} onChange={(event) => setAnnualValue(event.target.value)} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="cu-owner">Owner</Label>
                <select id="cu-owner" className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm" value={ownerId} onChange={(event) => setOwnerId(event.target.value)}>
                  <option value="">Select member</option>
                  {members.map((member) => (
                    <option key={member.id} value={member.id}>{member.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <Button type="submit">Add customer</Button>
          </form>
        </CardContent>
      </Card>

      {customers.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-sm text-muted-foreground">No customers yet.</CardContent>
        </Card>
      ) : (
        <div className="dash-stagger grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {customers.map((customer, index) => {
            const initials = customer.name
              .split(' ')
              .map((part) => part[0])
              .slice(0, 2)
              .join('')
            const statusTone =
              customer.status === 'active'
                ? 'bg-success/15 text-success-foreground'
                : customer.status === 'churned'
                  ? 'bg-muted text-muted-foreground'
                  : 'bg-info/15 text-info-foreground'
            return (
              <Card
                key={customer.id}
                elevated
                className="dash-card-hover dash-enter group relative overflow-hidden"
                data-delay={(index % 9) + 1}
              >
                <div
                  aria-hidden
                  className={cn(
                    'absolute inset-x-0 top-0 h-0.5 bg-linear-to-r',
                    customer.status === 'active'
                      ? 'from-success/70 to-chart-4/70'
                      : customer.status === 'churned'
                        ? 'from-muted-foreground/40 to-muted-foreground/10'
                        : 'from-info/70 to-chart-1/70',
                  )}
                />
                <CardHeader className="flex-row items-start justify-between gap-4">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="dash-avatar size-10 shrink-0 bg-brand/10 text-base text-brand">
                      {initials}
                    </span>
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <CardTitle className="truncate">{customer.name}</CardTitle>
                      <p className="truncate text-sm text-muted-foreground">{customer.company}</p>
                    </div>
                  </div>
                  <span className={cn('dash-chip shrink-0', statusTone)}>
                    {CUSTOMER_STATUS_LABELS[customer.status]}
                  </span>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                  <span className="truncate text-sm text-muted-foreground">{customer.email}</span>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <span className="font-semibold tabular-nums text-foreground">
                      {customer.annualValue.toLocaleString()}
                      <span className="ml-1 text-xs font-normal text-muted-foreground">/ yr</span>
                    </span>
                    <span className="text-muted-foreground">Last contact {formatDate(customer.lastContact)}</span>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

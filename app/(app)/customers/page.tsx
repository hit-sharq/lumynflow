'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useCustomers } from '@/lib/store'
import { useMembers } from '@/lib/store'
import { CUSTOMER_STATUS_LABELS, formatDate } from '@/lib/format'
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
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Customers</h1>
        <p className="text-sm text-muted-foreground">Manage customer records and their value.</p>
      </div>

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
        <div className="grid gap-4">
          {customers.map((customer) => (
            <Card key={customer.id}>
              <CardHeader className="flex-row items-start justify-between gap-4">
                <div className="flex min-w-0 flex-col gap-1">
                  <CardTitle>{customer.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{customer.company}</p>
                </div>
                <Badge variant="outline">{CUSTOMER_STATUS_LABELS[customer.status]}</Badge>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span>{customer.email}</span>
                <span>Annual value: {customer.annualValue.toLocaleString()}</span>
                <span>Last contact: {formatDate(customer.lastContact)}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

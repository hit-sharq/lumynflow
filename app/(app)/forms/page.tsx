'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useForms } from '@/lib/store'
import { formatDate } from '@/lib/format'
import type { FormDefinition } from '@/lib/types'

export default function FormsPage() {
  const { forms, createForm, updateForm } = useForms()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const handleCreate = (event: React.FormEvent) => {
    event.preventDefault()
    if (!name.trim()) return
    createForm(name.trim(), description.trim())
    setName('')
    setDescription('')
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Forms</h1>
          <p className="text-sm text-muted-foreground">Build forms and collect submissions.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>New form</CardTitle>
          <CardDescription>Create a form to start collecting submissions.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="form-name">Name</Label>
              <Input id="form-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Leave request" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="form-description">Description</Label>
              <Input id="form-description" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="What should this form collect?" />
            </div>
            <Button type="submit">Create form</Button>
          </form>
        </CardContent>
      </Card>

      {forms.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-sm text-muted-foreground">No forms yet. Create one to collect submissions.</CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {forms.map((form) => (
            <Card key={form.id}>
              <CardHeader className="flex-row items-start justify-between gap-4">
                <div className="flex min-w-0 flex-col gap-1">
                  <CardTitle>{form.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{form.description}</p>
                </div>
                <Badge variant="outline">{form.status === 'open' ? 'Open' : 'Closed'}</Badge>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span>{form.fields.length} fields</span>
                <span>Slug: {form.slug}</span>
                <a
                  href={`/f/${form.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-brand underline-offset-4 hover:underline"
                >
                  Open form ↗
                </a>
                <span>Created {formatDate(form.createdAt)}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateForm(form.id, { status: form.status === 'open' ? 'closed' : 'open' })}
                >
                  {form.status === 'open' ? 'Close form' : 'Reopen form'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

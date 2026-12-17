'use client'

import { useState } from 'react'
import { ArrowRight, ExternalLink, Eye, Plus, Settings2, Trash2 } from 'lucide-react'
import Link from 'next/link'
import { Button, buttonVariants } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useForms } from '@/lib/store'
import { PageHeader } from '@/components/shared/page-header'
import { formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { FormDefinition } from '@/lib/types'

function StatusBadge({ status }: { status: FormDefinition['status'] }) {
  const open = status === 'open'
  return (
    <Badge
      variant={open ? 'default' : 'outline'}
      className={cn(open ? 'bg-success/15 text-success-foreground ring-1 ring-success/25' : '')}
    >
      <span className={cn('size-1.5 rounded-full', open ? 'bg-success' : 'bg-muted-foreground')} aria-hidden />
      {open ? 'Open' : 'Closed'}
    </Badge>
  )
}

function FormCard({ form }: { form: FormDefinition }) {
  const { updateForm } = useForms()
  const open = form.status === 'open'

  return (
    <Card className="group relative overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      <div
        aria-hidden
        className={cn(
          'absolute inset-x-0 top-0 h-1 bg-linear-to-r',
          open ? 'from-brand to-chart-3' : 'from-muted-foreground/30 to-muted-foreground/10',
        )}
      />
      <CardHeader className="flex-row items-start justify-between gap-4 pb-3">
        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle className="truncate text-base">{form.name}</CardTitle>
            <StatusBadge status={form.status} />
          </div>
          <CardDescription className="line-clamp-2">{form.description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 pt-0">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span>{form.fields.length} fields</span>
          <span className="font-mono">/{form.slug}</span>
          <span>Created {formatDate(form.createdAt)}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/f/${form.slug}`}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ size: 'sm' })}
          >
            <ExternalLink aria-hidden className="size-3.5" />
            Open form
          </Link>
          <Button variant="outline" size="sm" onClick={() => updateForm(form.id, { status: open ? 'closed' : 'open' })}>
            {open ? 'Close' : 'Reopen'}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="ml-auto text-muted-foreground hover:text-destructive"
            aria-label={`Settings for ${form.name}`}
          >
            <Settings2 aria-hidden className="size-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default function FormsPage() {
  const { forms, createForm } = useForms()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleCreate = (event: React.FormEvent) => {
    event.preventDefault()
    if (!name.trim()) {
      setError('Give your form a name.')
      return
    }
    createForm(name.trim(), description.trim())
    setName('')
    setDescription('')
    setError(null)
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <PageHeader
        eyebrow="Capture"
        title="Forms"
        description="Build forms and collect submissions. Share a link, then review every response in submissions."
      />

      <Card className="overflow-hidden">
        <div
          aria-hidden
          className="h-1 w-full bg-linear-to-r from-brand via-chart-3 to-chart-4/60"
        />
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Plus aria-hidden className="size-4 text-brand" />
            <CardTitle>New form</CardTitle>
          </div>
          <CardDescription>Give it a name and a short description, then share its link.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="grid gap-4 sm:grid-cols-[1fr_1.4fr_auto] sm:items-end">
            <div className="flex flex-col gap-2">
              <Label htmlFor="form-name">Name</Label>
              <Input
                id="form-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Leave request"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="form-description">Description</Label>
              <Input
                id="form-description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="What should this form collect?"
              />
            </div>
            <Button type="submit" className="sm:pb-2.5">
              Create form
            </Button>
          </form>
          {error && <p role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">Your forms</h2>
        <span className="text-xs text-muted-foreground">{forms.length} total</span>
      </div>

      {forms.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-2 py-14 text-center">
            <Plus className="size-8 text-muted-foreground" aria-hidden />
            <p className="font-medium">No forms yet</p>
            <p className="text-sm text-muted-foreground">Create your first form to start collecting responses.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {forms.map((form) => (
            <FormCard key={form.id} form={form} />
          ))}
        </div>
      )}
    </div>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { BrandGlyph } from '@/components/marketing/brand-glyph'

type Field = {
  id: string
  label: string
  type: 'text' | 'dropdown' | 'date' | 'checkbox' | 'file' | string
  required: boolean
  options: string[]
}

type FormPayload = {
  id: string
  name: string
  description: string
  slug: string
  fields: Field[]
}

export default function PublicFormPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const [slug, setSlug] = useState<string | null>(null)

  useEffect(() => {
    params.then((p) => setSlug(p.slug))
  }, [params])

  const [form, setForm] = useState<FormPayload | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!slug) return
    let cancelled = false
    setLoading(true)
    fetch(`/api/forms?slug=${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return
        if (data) setForm(data as FormPayload)
        else setLoadError('This form could not be found or is closed.')
      })
      .catch(() => setLoadError('Something went wrong loading this form.'))
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [slug])

  if (loading) {
    return (
      <main className="flex min-h-svh items-center justify-center bg-background px-4 py-12">
        <p className="text-sm text-muted-foreground">Loading form…</p>
      </main>
    )
  }

  if (!form) {
    return (
      <main className="flex min-h-svh items-center justify-center bg-background px-4 py-12">
        <div className="w-full max-w-md text-center">
          <BrandGlyph className="mx-auto size-10 rounded-xl" />
          <h1 className="mt-4 text-xl font-semibold tracking-tight">Form not available</h1>
          <p className="mt-2 text-sm text-muted-foreground">{loadError ?? 'This form may be closed.'}</p>
        </div>
      </main>
    )
  }

  return <PublicFormClient form={form} />
}

function PublicFormClient({ form }: { form: FormPayload }) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitterName, setSubmitterName] = useState('')
  const [submitterEmail, setSubmitterEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const setAnswer = (id: string, value: string) =>
    setAnswers((prev) => ({ ...prev, [id]: value }))

  const requiredMissing = form.fields.some(
    (field) => field.required && field.type !== 'file' && !answers[field.id]?.trim(),
  )

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    setError(null)
    if (requiredMissing) {
      setError('Please fill in all required fields.')
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formId: form.id,
          submitterName,
          submitterEmail,
          answers,
        }),
      })
      if (!res.ok) throw new Error('Could not submit your request.')
      setDone(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <main className="flex min-h-svh items-center justify-center bg-background px-4 py-12">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-success/10 text-success">
            <span className="text-xl font-semibold">✓</span>
          </div>
          <h1 className="mt-4 text-xl font-semibold tracking-tight">Request submitted</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Thanks, {submitterName || 'there'}. Your request has been received and will be reviewed.
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-xl">
        <div className="mb-6 flex items-center gap-2">
          <BrandGlyph className="size-8 rounded-lg" />
          <span className="font-semibold tracking-tight">Lumyn Flow</span>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">{form.name}</CardTitle>
            {form.description && <CardDescription>{form.description}</CardDescription>}
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="submitter-name">Your name</Label>
                  <Input
                    id="submitter-name"
                    required
                    value={submitterName}
                    onChange={(event) => setSubmitterName(event.target.value)}
                    placeholder="Full name"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="submitter-email">Email</Label>
                  <Input
                    id="submitter-email"
                    type="email"
                    value={submitterEmail}
                    onChange={(event) => setSubmitterEmail(event.target.value)}
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              {form.fields.map((field) => (
                <FieldField
                  key={field.id}
                  field={field}
                  value={answers[field.id] ?? ''}
                  onChange={(value) => setAnswer(field.id, value)}
                />
              ))}

              {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

              <Button type="submit" disabled={submitting || requiredMissing} className="w-full">
                {submitting ? 'Submitting…' : 'Submit request'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

function FieldField({
  field,
  value,
  onChange,
}: {
  field: { id: string; label: string; type: string; required: boolean; options: string[] }
  value: string
  onChange: (value: string) => void
}) {
  const id = `field-${field.id}`
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>
        {field.label}
        {field.required && <span className="text-destructive"> *</span>}
      </Label>
      {field.type === 'dropdown' ? (
        <select
          id={id}
          required={field.required}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          <option value="">Select…</option>
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : field.type === 'date' ? (
        <Input
          id={id}
          type="date"
          required={field.required}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : field.type === 'checkbox' ? (
        <label className="flex items-center gap-2 py-2 text-sm">
          <input
            id={id}
            type="checkbox"
            checked={value === 'true'}
            onChange={(event) => onChange(event.target.checked ? 'true' : 'false')}
          />
          {field.label}
        </label>
      ) : field.type === 'textarea' ? (
        <Textarea
          id={id}
          required={field.required}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={field.label}
        />
      ) : (
        <Input
          id={id}
          type={field.type === 'email' ? 'email' : field.type === 'number' ? 'number' : 'text'}
          required={field.required}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </div>
  )
}

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useWorkflows, useMembers } from '@/lib/store'
import { WORKFLOW_TEMPLATES } from '@/lib/data/templates'
import type { WorkflowStep } from '@/lib/types'
import { cn } from '@/lib/utils'

type EditableStep = Omit<WorkflowStep, 'id'> & { id: string }

function emptyStep(): EditableStep {
  return { id: Math.random().toString(36).slice(2), type: 'action', title: '', description: '' }
}

export default function NewWorkflowPage() {
  const router = useRouter()
  const { createWorkflow } = useWorkflows()
  const { members } = useMembers()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [steps, setSteps] = useState<EditableStep[]>([
    { id: 's1', type: 'trigger', title: 'Trigger', description: 'Starts when a form is submitted' },
    emptyStep(),
  ])
  const [templateId, setTemplateId] = useState('blank')

  const applyTemplate = (id: string) => {
    setTemplateId(id)
    const template = WORKFLOW_TEMPLATES.find((entry) => entry.id === id)
    if (!template) return
    setSteps(template.steps.map((step) => ({ ...step, id: Math.random().toString(36).slice(2) })))
  }

  const updateStep = (index: number, patch: Partial<EditableStep>) => {
    setSteps((current) => current.map((step, i) => (i === index ? { ...step, ...patch } : step)))
  }

  const addStep = () => setSteps((current) => [...current, emptyStep()])

  const removeStep = (index: number) => setSteps((current) => current.filter((_, i) => i !== index))

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const workflow = createWorkflow({
      name: name.trim() || 'Untitled workflow',
      description: description.trim() || 'No description provided.',
      steps: steps
        .filter((step) => step.title.trim())
        .map(({ id, ...rest }) => rest),
    })
    router.push(`/workflows/${workflow.id}`)
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Create workflow</h1>
        <p className="text-sm text-muted-foreground">Start from a template or add your own steps.</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Details</CardTitle>
            <CardDescription>Name and describe this workflow.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="template">Template</Label>
              <div className="flex flex-wrap gap-2" id="template">
                {WORKFLOW_TEMPLATES.map((template) => (
                  <button
                    key={template.id}
                    type="button"
                    onClick={() => applyTemplate(template.id)}
                    className={cn(
                      'rounded-full border px-3 py-1 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      templateId === template.id
                        ? 'border-transparent bg-brand text-brand-foreground'
                        : 'border-border bg-card hover:bg-muted',
                    )}
                  >
                    {template.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Leave request approval" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="What does this workflow automate?" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Steps</CardTitle>
            <CardDescription>Steps run in order after the trigger.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex flex-col gap-3 rounded-lg border border-border p-4">
                <div className="flex flex-wrap gap-3">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor={`step-type-${index}`}>Type</Label>
                    <select
                      id={`step-type-${index}`}
                      className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm"
                      value={step.type}
                      onChange={(event) => updateStep(index, { type: event.target.value as EditableStep['type'] })}
                    >
                      <option value="trigger">Trigger</option>
                      <option value="action">Action</option>
                      <option value="condition">Condition</option>
                      <option value="approval">Approval</option>
                    </select>
                  </div>
                  <div className="flex min-w-40 flex-1 flex-col gap-2">
                    <Label htmlFor={`step-title-${index}`}>Title</Label>
                    <Input id={`step-title-${index}`} value={step.title} onChange={(event) => updateStep(index, { title: event.target.value })} placeholder="Manager review" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor={`step-desc-${index}`}>Description</Label>
                  <Textarea id={`step-desc-${index}`} value={step.description} onChange={(event) => updateStep(index, { description: event.target.value })} />
                </div>
                {step.type === 'approval' && (
                  <div className="flex flex-col gap-2">
                    <Label htmlFor={`step-assignee-${index}`}>Approver</Label>
                    <select
                      id={`step-assignee-${index}`}
                      className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm"
                      value={step.assigneeId ?? ''}
                      onChange={(event) => updateStep(index, { assigneeId: event.target.value || undefined })}
                    >
                      <option value="">Select member</option>
                      {members.map((member) => (
                        <option key={member.id} value={member.id}>{member.name}</option>
                      ))}
                    </select>
                  </div>
                )}
                {steps.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeStep(index)}
                    className="w-fit text-sm font-medium text-destructive outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Remove step
                  </button>
                )}
              </div>
            ))}
            <Button type="button" variant="outline" onClick={addStep}>
              Add step
            </Button>
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button type="submit">Create workflow</Button>
        </div>
      </form>
    </div>
  )
}

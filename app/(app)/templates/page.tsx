'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { generateWorkflowDraft, EXAMPLE_PROMPTS } from '@/lib/workflow-generator'
import { useWorkflows } from '@/lib/store'
import type { WorkflowDraft } from '@/lib/workflow-generator'

export default function AiAssistantPage() {
  const router = useRouter()
  const { createWorkflow } = useWorkflows()
  const [prompt, setPrompt] = useState('')
  const [variant, setVariant] = useState('0')
  const [draft, setDraft] = useState<WorkflowDraft | null>(null)

  const generate = async () => {
    if (!prompt.trim()) return
    setDraft((await generateWorkflowDraft(prompt, Number(variant))) ?? null)
  }

  const createFromDraft = () => {
    if (!draft) return
    const workflow = createWorkflow({
      name: draft.name,
      description: draft.description,
      steps: draft.steps,
    })
    router.push(`/workflows/${workflow.id}`)
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Workflow Templates</h1>
        <p className="text-sm text-muted-foreground">Start from a template for your process and edit every step.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create from a template</CardTitle>
          <CardDescription>Pick an example or describe your process.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label>Try an example</Label>
            <div className="flex flex-wrap gap-2">
              {EXAMPLE_PROMPTS.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => setPrompt(example)}
                  className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium hover:bg-muted"
                >
                  {example.slice(0, 40)}…
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="prompt">Describe your process</Label>
            <Textarea id="prompt" value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="Create a leave approval workflow..." />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="variant">Variation</Label>
            <select id="variant" className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm" value={variant} onChange={(event) => setVariant(event.target.value)}>
              <option value="0">Default</option>
              <option value="1">Extra escalation step</option>
              <option value="2">Acknowledge step</option>
            </select>
          </div>
          <Button onClick={generate}>Build workflow</Button>
        </CardContent>
      </Card>

      {draft && (
        <Card>
          <CardHeader>
            <CardTitle>{draft.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{draft.description}</p>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <ol className="flex flex-col gap-2">
              {draft.steps.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Badge variant="secondary">{step.type}</Badge>
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="text-sm font-medium">{step.title}</span>
                    <span className="text-sm text-muted-foreground">{step.description}</span>
                  </div>
                </li>
              ))}
            </ol>
            <Button onClick={createFromDraft}>Create workflow</Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

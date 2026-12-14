import { getTemplate } from '@/lib/data/templates'
import type { StepType, WorkflowStep } from '@/lib/types'

export type DraftStep = Omit<WorkflowStep, 'id'>

export type WorkflowDraft = {
  name: string
  description: string
  steps: DraftStep[]
}

const KEYWORD_TEMPLATES = [
  { pattern: /leave|vacation|time off|holiday/i, templateId: 'leave' as const },
  { pattern: /expense|reimburs|receipt/i, templateId: 'expense' as const },
  { pattern: /onboard|new customer|welcome/i, templateId: 'onboarding' as const },
]

function buildBaseSteps(prompt: string): { name: string; steps: DraftStep[] } {
  const match = KEYWORD_TEMPLATES.find((entry) => entry.pattern.test(prompt))
  if (match) {
    const template = getTemplate(match.templateId)
    return { name: template.name, steps: template.steps.map((step) => ({ ...step })) }
  }

  const subject = prompt.trim().split(/\s+/).slice(0, 4).join(' ') || 'Request'
  return {
    name: 'Custom process',
    steps: [
      { type: 'trigger', title: `${subject} submitted`, description: 'Starts when the request is received' },
      { type: 'approval', title: 'Review request', description: 'Owner reviews and approves or declines' },
      { type: 'action', title: 'Notify requester', description: 'Sends the outcome to the person who asked' },
    ],
  }
}

function insertStep(steps: DraftStep[], index: number, step: DraftStep) {
  return [...steps.slice(0, index), step, ...steps.slice(index)]
}

export function generateWorkflowDraft(prompt: string, variant: number): WorkflowDraft {
  const base = buildBaseSteps(prompt)
  const description = prompt.trim().slice(0, 160) || 'Describe the process to generate a workflow.'
  let steps = base.steps

  if (variant % 3 === 1) {
    const approvalIndex = steps.findIndex((step) => step.type === 'approval')
    const insertAt = approvalIndex === -1 ? steps.length - 1 : approvalIndex + 1
    steps = insertStep(steps, Math.max(insertAt, 1), {
      type: 'action' as StepType,
      title: 'Escalate after 48 hours',
      description: 'Reminds the approver and notifies their manager if no response',
    })
  }

  if (variant % 3 === 2) {
    steps = insertStep(steps, 1, {
      type: 'action',
      title: 'Acknowledge submission',
      description: 'Confirms receipt to the requester with an expected timeline',
    })
  }

  return { name: base.name, description, steps }
}

export const EXAMPLE_PROMPTS = [
  'Create a leave approval workflow where employees submit requests, managers review them, and HR receives the final approved request.',
  'Build an expense reimbursement process with finance review for claims over $500.',
  'Set up customer onboarding that creates a workspace after the contract is signed.',
]

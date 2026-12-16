import OpenAI from 'openai'
import { getTemplate } from '@/lib/data/templates'
import type { StepType, WorkflowStep } from '@/lib/types'

export type DraftStep = Omit<WorkflowStep, 'id'>

export type WorkflowDraft = {
  name: string
  description: string
  steps: DraftStep[]
}

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null

export function isAiConfigured(): boolean {
  return Boolean(process.env.OPENAI_API_KEY)
}

const SYSTEM_PROMPT = `You turn a plain-language process description into a structured workflow.
Return ONLY JSON matching this schema:
{
  "name": string (short title),
  "description": string (one sentence),
  "steps": array of 3-8 steps, each:
    { "type": "trigger" | "action" | "condition" | "approval",
      "title": string,
      "description": string,
      "assigneeRole": string | null }
Rules:
- The first step must be a "trigger".
- Include at least one "approval" if the process needs sign-off.
- Keep titles short and actionable.
- Do not include an "id" field.
`

const KEYWORD_TEMPLATES: Array<{ pattern: RegExp; templateId: 'leave' | 'onboarding' | 'expense' }> = [
  { pattern: /leave|vacation|time off|holiday/i, templateId: 'leave' },
  { pattern: /expense|reimburs|receipt/i, templateId: 'expense' },
  { pattern: /onboard|new hire|welcome|contract/i, templateId: 'onboarding' },
]

function fallbackFor(prompt: string): WorkflowDraft {
  const match = KEYWORD_TEMPLATES.find((entry) => entry.pattern.test(prompt))
  const template = match ? getTemplate(match.templateId) : getTemplate('blank')
  return {
    name: template.name,
    description: prompt.slice(0, 160) || template.description,
    steps: template.steps.map((step) => ({ ...step })),
  }
}

export const EXAMPLE_PROMPTS = [
  'Create a leave approval workflow',
  'Create an expense reimbursement workflow',
  'Create an onboarding workflow for a new hire',
]

function safeParse(raw: string): WorkflowDraft | null {
  try {
    // Strip code fences if the model wraps JSON.
    const cleaned = raw.replace(/```(json)?/gi, '').trim()
    const parsed = JSON.parse(cleaned)
    if (
      !parsed ||
      typeof parsed.name !== 'string' ||
      !Array.isArray(parsed.steps) ||
      parsed.steps.length === 0
    ) {
      return null
    }
    const steps: DraftStep[] = parsed.steps
      .filter((s: any) => s && typeof s.title === 'string' && typeof s.type === 'string')
      .map((s: any) => ({
        type: s.type as StepType,
        title: String(s.title),
        description: String(s.description ?? ''),
        assigneeId: null,
      }))
    return { name: parsed.name, description: parsed.description ?? '', steps }
  } catch {
    return null
  }
}

export async function generateWorkflowDraft(
  prompt: string,
  variant = 0,
): Promise<WorkflowDraft | null> {
  // Fallback to templates when AI isn't configured or fails.
  if (!openai) return fallbackFor(prompt)

  try {
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
      temperature: 0.3,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: `Process: ${prompt}${variant ? `\nVariation hint: ${variant}` : ''}` },
      ],
    })
    const raw = completion.choices[0]?.message?.content ?? ''
    const draft = safeParse(raw)
    return draft ?? fallbackFor(prompt)
  } catch (error) {
    console.error('[openai] generation failed, falling back to template', error)
    return fallbackFor(prompt)
  }
}
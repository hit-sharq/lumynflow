import type { WorkflowStep } from '@/lib/types'

export type WorkflowTemplate = {
  id: 'blank' | 'leave' | 'onboarding' | 'expense'
  name: string
  description: string
  steps: Omit<WorkflowStep, 'id'>[]
}

export const WORKFLOW_TEMPLATES: WorkflowTemplate[] = [
  {
    id: 'blank',
    name: 'Blank workflow',
    description: 'Start with a trigger and add steps yourself.',
    steps: [
      { type: 'trigger', title: 'Trigger', description: 'Starts when a form is submitted' },
      { type: 'action', title: 'First action', description: 'Describe what should happen' },
    ],
  },
  {
    id: 'leave',
    name: 'Leave approval',
    description: 'Manager review, then HR sign-off for longer leave.',
    steps: [
      { type: 'trigger', title: 'Leave form submitted', description: 'Starts when the leave request form is submitted' },
      { type: 'approval', title: 'Manager review', description: 'Line manager approves or declines the request' },
      { type: 'condition', title: 'Longer than 5 days?', description: 'If yes, HR must also approve' },
      { type: 'approval', title: 'HR final approval', description: 'HR confirms policy and cover arrangements' },
      { type: 'action', title: 'Notify employee', description: 'Sends the confirmation and updates the calendar' },
    ],
  },
  {
    id: 'onboarding',
    name: 'Customer onboarding',
    description: 'Provision a workspace and book the kickoff call.',
    steps: [
      { type: 'trigger', title: 'Contract signed', description: 'Starts when the deal moves to Closed won' },
      { type: 'action', title: 'Create customer workspace', description: 'Provisions the workspace and default roles' },
      { type: 'approval', title: 'Kickoff plan sign-off', description: 'Customer success confirms the kickoff plan' },
      { type: 'action', title: 'Schedule kickoff call', description: 'Sends a calendar invite to the customer' },
    ],
  },
  {
    id: 'expense',
    name: 'Expense reimbursement',
    description: 'Finance review for claims above the threshold.',
    steps: [
      { type: 'trigger', title: 'Expense claim submitted', description: 'Starts when an expense claim form is submitted' },
      { type: 'condition', title: 'Amount over $500?', description: 'Claims above $500 need finance review' },
      { type: 'approval', title: 'Finance review', description: 'Controller checks receipts and policy' },
      { type: 'action', title: 'Issue payment', description: 'Schedules the reimbursement in payroll' },
    ],
  },
]

export function getTemplate(id: WorkflowTemplate['id']) {
  return WORKFLOW_TEMPLATES.find((template) => template.id === id) ?? WORKFLOW_TEMPLATES[0]
}

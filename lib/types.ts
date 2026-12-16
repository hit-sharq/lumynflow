export type WorkflowStatus = 'draft' | 'active' | 'paused' | 'archived'

export type StepType = 'trigger' | 'action' | 'condition' | 'approval'

export type WorkflowStep = {
  id: string
  type: StepType
  title: string
  description: string
  assigneeId?: string
}

export type WorkflowExecution = {
  id: string
  subject: string
  startedAt: string
  durationHours?: number
  outcome: 'completed' | 'in_progress' | 'failed'
}

export type Workflow = {
  id: string
  name: string
  description: string
  status: WorkflowStatus
  ownerId: string
  updatedAt: string
  executions: number
  completionRate: number
  avgCompletionHours: number
  steps: WorkflowStep[]
  history: WorkflowExecution[]
}

export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done'

export type Priority = 'low' | 'medium' | 'high' | 'urgent'

export type TaskComment = {
  id: string
  authorId: string
  body: string
  createdAt: string
}

export type TaskActivity = {
  id: string
  text: string
  time: string
}

export type Task = {
  id: string
  title: string
  description: string
  assigneeId: string
  priority: Priority
  status: TaskStatus
  dueDate: string
  workflowId?: string
  comments: TaskComment[]
  activity: TaskActivity[]
}

export type Role = 'owner' | 'admin' | 'member' | 'viewer'

export type Member = {
  id: string
  name: string
  email: string
  title: string
  role: Role
  status: 'active' | 'invited'
}

export type FieldType = 'text' | 'dropdown' | 'date' | 'checkbox' | 'file'

export type FormField = {
  id: string
  label: string
  type: FieldType
  required: boolean
  options: string[]
}

export type FormDefinition = {
  id: string
  name: string
  description: string
  slug: string
  status: 'open' | 'closed'
  fields: FormField[]
  createdAt: string
}

export type SubmissionStatus = 'new' | 'in_review' | 'approved' | 'rejected'

export type Submission = {
  id: string
  formId: string
  submitterName: string
  submitterEmail: string
  submittedAt: string
  status: SubmissionStatus
  answers: Record<string, string>
}

export type CustomerStatus = 'lead' | 'active' | 'churned'

export type Customer = {
  id: string
  name: string
  company: string
  email: string
  status: CustomerStatus
  annualValue: number
  lastContact: string
  ownerId: string
}

export type Notification = {
  id: string
  text: string
  time: string
  read: boolean
}

export type ActivityEvent = {
  id: string
  actorId: string
  text: string
  time: string
}

export type Workspace = {
  id: string
  name: string
  slug: string
  timezone: string
  plan: string
}

export type Integration = {
  id: string
  name: string
  category: string
  description: string
  connected: boolean
  available: boolean
  webhookUrl?: string | null
}

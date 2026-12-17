import type {
  CustomerStatus,
  FieldType,
  Priority,
  Role,
  StepType,
  SubmissionStatus,
  TaskStatus,
  WorkflowStatus,
} from '@/lib/types'

export const WORKFLOW_STATUS_LABELS: Record<WorkflowStatus, string> = {
  draft: 'Draft',
  active: 'Active',
  paused: 'Paused',
  archived: 'Archived',
}

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'To do',
  in_progress: 'In progress',
  review: 'In review',
  done: 'Done',
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
}

export const ROLE_LABELS: Record<Role, string> = {
  owner: 'Owner',
  admin: 'Admin',
  member: 'Member',
  viewer: 'Viewer',
}

export const ROLE_DESCRIPTIONS: Record<Role, string> = {
  owner: 'Full control, billing and workspace deletion',
  admin: 'Manage workflows, forms, members and integrations',
  member: 'Build workflows and forms, complete tasks and approvals',
  viewer: 'View workflows, tasks and analytics without editing',
}

export const STEP_TYPE_LABELS: Record<StepType, string> = {
  trigger: 'Trigger',
  action: 'Action',
  condition: 'Condition',
  approval: 'Approval',
}

export const FIELD_TYPE_LABELS: Record<FieldType, string> = {
  text: 'Text',
  dropdown: 'Dropdown',
  date: 'Date',
  checkbox: 'Checkbox',
  file: 'File upload',
}

export const SUBMISSION_STATUS_LABELS: Record<SubmissionStatus, string> = {
  new: 'New',
  in_review: 'In review',
  approved: 'Approved',
  rejected: 'Rejected',
}

export const CUSTOMER_STATUS_LABELS: Record<CustomerStatus, string> = {
  lead: 'Lead',
  active: 'Active',
  churned: 'Churned',
}

const dateFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
const dateTimeFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  timeZone: 'UTC',
})
const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function formatDate(value: string) {
  return dateFormatter.format(new Date(value))
}

export function formatDateTime(value: string) {
  return dateTimeFormatter.format(new Date(value))
}

export function formatCurrency(value: number) {
  return currencyFormatter.format(value)
}

export function formatHours(hours: number) {
  if (hours === 0) return 'No runs yet'
  if (hours < 48) return `${hours}h`
  return `${Math.round(hours / 24)} days`
}

export function createId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`
}

export function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function escapeCsvValue(value: string) {
  const needsQuotes = /[",\n]/.test(value)
  const escaped = value.replace(/"/g, '""')
  return needsQuotes ? `"${escaped}"` : escaped
}

export function toCsv(rows: string[][]) {
  return rows.map((row) => row.map(escapeCsvValue).join(',')).join('\n')
}

const DAY_MS = 24 * 60 * 60 * 1000

export function sparklineFromRecords<T extends { date: string }>(
  records: T[],
  days: number = 7,
): number[] {
  const now = new Date()
  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
  const counts = new Array(days).fill(0)

  for (const record of records) {
    const recordDate = new Date(record.date)
    const recordDay = new Date(Date.UTC(recordDate.getUTCFullYear(), recordDate.getUTCMonth(), recordDate.getUTCDate()))
    const diffMs = today.getTime() - recordDay.getTime()
    const diffDays = Math.floor(diffMs / DAY_MS)
    if (diffDays >= 0 && diffDays < days) {
      counts[days - 1 - diffDays] += 1
    }
  }

  return counts
}

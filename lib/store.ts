'use client'

import { useCallback, useState } from 'react'
import useSWR from 'swr'
import { createId } from '@/lib/format'
import { CURRENT_USER_ID } from '@/lib/constants'
import { useCurrentUser } from '@/components/shared/use-current-user'
import type {
  Customer,
  FormDefinition,
  Integration,
  Member,
  Notification,
  Role,
  Submission,
  SubmissionStatus,
  Task,
  TaskStatus,
  Workflow,
  WorkflowStatus,
  WorkflowStep,
  Workspace,
  Priority,
  ActivityEvent,
} from '@/lib/types'

const KEYS = {
  workspaces: 'lumyn:workspaces',
  workflows: 'lumyn:workflows',
  tasks: 'lumyn:tasks',
  members: 'lumyn:members',
  forms: 'lumyn:forms',
  submissions: 'lumyn:submissions',
  customers: 'lumyn:customers',
  notifications: 'lumyn:notifications',
  integrations: 'lumyn:integrations',
  activity: 'lumyn:activity',
} as const

const STORE_OPTIONS = {
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  revalidateIfStale: false,
}

function entityFromKey(key: string): string {
  return key.split(':')[1]
}

async function fetchCollection<T>(entity: string): Promise<T[]> {
  const res = await fetch(`/api/${entity}`)
  if (!res.ok) return []
  return res.json()
}

async function persistCollection<T>(entity: string, items: T[]): Promise<void> {
  const res = await fetch(`/api/${entity}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items }),
  })
  if (!res.ok) {
    const message = await res.text().catch(() => '')
    throw new Error(`Failed to save ${entity} (${res.status})${message ? `: ${message.slice(0, 200)}` : ''}`)
  }
}

function useCollection<T>(key: string, entity: string) {
  const { data, mutate } = useSWR<T[]>(key, () => fetchCollection<T>(entity), {
    ...STORE_OPTIONS,
  })

  const update = useCallback(
    (recipe: (current: T[]) => T[]) => {
      const current = data ?? []
      const next = recipe(current)
      mutate(next, { revalidate: false })
      persistCollection(entity, next).catch((error) => {
        console.error('[store]', entity, error)
        // Roll back the optimistic update so the UI matches persisted data.
        mutate(current, { revalidate: false })
        throw error
      })
    },
    [data, entity, mutate],
  )

  return { items: data ?? [], update, mutate }
}

export function useWorkspaces() {
  const { items: workspaces, update } = useCollection<Workspace>(KEYS.workspaces, 'workspaces')
  const [currentId, setCurrentId] = useState<string | null>(null)
  const workspace = workspaces.find((item) => item.id === currentId) ?? workspaces[0]

  const switchWorkspace = useCallback((id: string) => setCurrentId(id), [])

  const updateWorkspace = useCallback(
    (patch: Partial<Omit<Workspace, 'id'>>) =>
      update((list) => list.map((item) => (item.id === workspace?.id ? { ...item, ...patch } : item))),
    [update, workspace?.id],
  )

  return { workspaces, workspace, switchWorkspace, updateWorkspace }
}

export type NewWorkflowInput = {
  name: string
  description: string
  steps: Omit<WorkflowStep, 'id'>[]
}

export function useWorkflows() {
  const { items: workflows, update } = useCollection<Workflow>(KEYS.workflows, 'workflows')
  const { userId } = useCurrentUser()

  const createWorkflow = useCallback(
    (input: NewWorkflowInput) => {
      const workflow: Workflow = {
        id: createId('wf'),
        name: input.name,
        description: input.description,
        status: 'draft',
        ownerId: userId ?? CURRENT_USER_ID,
        updatedAt: new Date().toISOString(),
        executions: 0,
        completionRate: 0,
        avgCompletionHours: 0,
        steps: input.steps.map((step) => ({ ...step, id: createId('st') })),
        history: [],
      }
      update((list) => [workflow, ...list])
      return workflow
    },
    [update],
  )

  const updateWorkflow = useCallback(
    (id: string, patch: Partial<Omit<Workflow, 'id'>>) =>
      update((list) =>
        list.map((item) => (item.id === id ? { ...item, ...patch, updatedAt: new Date().toISOString() } : item)),
      ),
    [update],
  )

  const setWorkflowStatus = useCallback(
    (id: string, status: WorkflowStatus) => updateWorkflow(id, { status }),
    [updateWorkflow],
  )

  const duplicateWorkflow = useCallback(
    (id: string) => {
      const copyId = createId('wf')
      update((list) => {
        const source = list.find((item) => item.id === id)
        if (!source) return list
        const copy: Workflow = {
          ...source,
          id: copyId,
          name: `${source.name} (copy)`,
          status: 'draft',
          updatedAt: new Date().toISOString(),
          executions: 0,
          completionRate: 0,
          avgCompletionHours: 0,
          steps: source.steps.map((step) => ({ ...step, id: createId('st') })),
          history: [],
        }
        return [copy, ...list]
      })
      return copyId
    },
    [update],
  )

  return { workflows, createWorkflow, updateWorkflow, setWorkflowStatus, duplicateWorkflow }
}

export type NewTaskInput = {
  title: string
  description: string
  assigneeId: string
  priority: Priority
  dueDate: string
  workflowId?: string
}

export function useTasks() {
  const { items: tasks, update } = useCollection<Task>(KEYS.tasks, 'tasks')
  const { userId } = useCurrentUser()

  const createTask = useCallback(
    (input: NewTaskInput) => {
      const task: Task = {
        id: createId('tk'),
        title: input.title,
        description: input.description,
        assigneeId: input.assigneeId,
        priority: input.priority,
        dueDate: input.dueDate,
        workflowId: input.workflowId,
        status: 'todo',
        comments: [],
        activity: [{ id: createId('a'), text: 'Created the task', time: 'Just now' }],
      }
      update((list) => [task, ...list])
      return task
    },
    [update],
  )

  const updateTask = useCallback(
    (id: string, patch: Partial<Omit<Task, 'id' | 'comments' | 'activity'>>, activityText?: string) =>
      update((list) =>
        list.map((item) => {
          if (item.id !== id) return item
          const activity = activityText
            ? [{ id: createId('a'), text: activityText, time: 'Just now' }, ...item.activity]
            : item.activity
          return { ...item, ...patch, activity }
        }),
      ),
    [update],
  )

  const addComment = useCallback(
    (id: string, body: string) =>
      update((list) =>
        list.map((item) =>
          item.id === id
            ? {
                ...item,
                comments: [...item.comments, { id: createId('c'), authorId: userId ?? CURRENT_USER_ID, body, createdAt: new Date().toISOString() }],
              }
            : item,
        ),
      ),
    [update],
  )

  const moveTask = useCallback(
    (id: string, status: TaskStatus, label: string) => updateTask(id, { status }, `Moved to ${label}`),
    [updateTask],
  )

  return { tasks, createTask, updateTask, addComment, moveTask }
}

export function useMembers() {
  const { items: members, update, mutate } = useCollection<Member>(KEYS.members, 'members')

  const inviteMember = useCallback(
    async (email: string, role: Role) => {
      const res = await fetch('/api/members/invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role }),
      })
      if (!res.ok) {
        const message = await res.text().catch(() => '')
        throw new Error(`Failed to invite member${message ? `: ${message.slice(0, 200)}` : ''}`)
      }
      await mutate(undefined, { revalidate: true })
    },
    [mutate],
  )

  const updateMemberRole = useCallback(
    (id: string, role: Role) =>
      update((list) => list.map((member) => (member.id === id ? { ...member, role } : member))),
    [update],
  )

  return { members, inviteMember, updateMemberRole }
}

export function useForms() {
  const { items: forms, update } = useCollection<FormDefinition>(KEYS.forms, 'forms')

  const createForm = useCallback(
    (name: string, description: string) => {
      const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
      const form: FormDefinition = {
        id: createId('fm'),
        name,
        description,
        slug: `${slug || 'form'}-${Math.random().toString(36).slice(2, 6)}`,
        status: 'open',
        createdAt: new Date().toISOString(),
        fields: [{ id: createId('fld'), label: 'Full name', type: 'text', required: true, options: [] }],
      }
      update((list) => [form, ...list])
      return form
    },
    [update],
  )

  const updateForm = useCallback(
    (id: string, patch: Partial<Omit<FormDefinition, 'id' | 'createdAt'>>) =>
      update((list) => list.map((form) => (form.id === id ? { ...form, ...patch } : form))),
    [update],
  )

  return { forms, createForm, updateForm }
}

export function useSubmissions() {
  const { items: submissions, update } = useCollection<Submission>(KEYS.submissions, 'submissions')

  const updateSubmissionStatus = useCallback(
    (id: string, status: SubmissionStatus) =>
      update((list) => list.map((item) => (item.id === id ? { ...item, status } : item))),
    [update],
  )

  return { submissions, updateSubmissionStatus }
}

export type NewCustomerInput = Pick<Customer, 'name' | 'company' | 'email' | 'status' | 'annualValue' | 'ownerId'>

export function useCustomers() {
  const { items: customers, update } = useCollection<Customer>(KEYS.customers, 'customers')

  const addCustomer = useCallback(
    (input: NewCustomerInput) => {
      const customer: Customer = { ...input, id: createId('cu'), lastContact: new Date().toISOString() }
      update((list) => [customer, ...list])
      return customer
    },
    [update],
  )

  return { customers, addCustomer }
}

export function useNotifications() {
  const { items: notifications, update } = useCollection<Notification>(KEYS.notifications, 'notifications')

  const markAllRead = useCallback(() => update((list) => list.map((item) => ({ ...item, read: true }))), [update])

  const unreadCount = notifications.filter((item) => !item.read).length

  return { notifications, unreadCount, markAllRead }
}

export function useIntegrations() {
  const { items: integrations, update } = useCollection<Integration>(KEYS.integrations, 'integrations')

  const toggleIntegration = useCallback(
    (id: string) =>
      update((list) =>
        list.map((item) => (item.id === id && item.available ? { ...item, connected: !item.connected } : item)),
      ),
    [update],
  )

  return { integrations, toggleIntegration }
}

export function useActivity() {
  const { items: activity } = useCollection<ActivityEvent>(KEYS.activity, 'activity')
  return { activity }
}

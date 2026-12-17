'use client'

import useSWR from 'swr'

const fetcher = (url: string) => fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(r.status)))

export type AdminStats = {
  workspaces: number
  workflows: { total: number; active: number }
  tasks: { total: number; open: number }
  members: { total: number; invited: number; byRole: Record<string, number> }
  submissions: { total: number; awaitingReview: number }
  customers: number
  forms: number
  executions: { total: number; completed: number; rate: number }
}

export type AdminRecent = {
  workflows: { id: string; name: string; status: string; updatedAt: string; ownerId: string }[]
  tasks: { id: string; title: string; status: string; assigneeId: string }[]
  submissions: { id: string; submitterName: string; status: string; submittedAt: string }[]
  customers: { id: string; name: string; company: string; status: string }[]
}

export function useAdminStats() {
  const { data, error, isLoading, mutate } = useSWR<AdminStats>('/api/admin/stats', fetcher)
  return { stats: data, error, isLoading, refresh: mutate }
}

export function useAdminRecent() {
  const { data, error, isLoading } = useSWR<AdminRecent>('/api/admin/recent', fetcher)
  return { recent: data, error, isLoading }
}

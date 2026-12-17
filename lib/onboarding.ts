export type GuideStep = {
  id: string
  title: string
  description: string
  target: string // CSS selector for the element to highlight
  placement: 'top' | 'bottom' | 'left' | 'right'
}

export const ONBOARDING_STORAGE_KEY = 'lumyn:onboarding:dismissed'

export const GUIDE_STEPS: GuideStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to Lumyn Flow',
    description:
      'One workspace for requests, approvals, tasks and customer records. Automate your operations and scale delivery.',
    target: '[data-guide="hero"]',
    placement: 'bottom',
  },
  {
    id: 'stats',
    title: 'Keep an eye on your key metrics',
    description:
      'Stat cards show your active workflows, pending tasks, open forms and recent activity at a glance.',
    target: '[data-guide="stats"]',
    placement: 'top',
  },
  {
    id: 'activity',
    title: 'Track execution trends',
    description:
      'The activity chart visualizes workflow executions over time so you can spot bottlenecks quickly.',
    target: '[data-guide="activity"]',
    placement: 'top',
  },
  {
    id: 'tasks',
    title: 'Manage your tasks',
    description:
      'My Tasks lists everything assigned to you. Update status, add comments and track due dates.',
    target: '[data-guide="tasks"]',
    placement: 'top',
  },
  {
    id: 'workflows',
    title: 'Review recent workflows',
    description:
      'Recent Workflows shows your latest automations. Click one to view its steps and execution history.',
    target: '[data-guide="workflows"]',
    placement: 'top',
  },
  {
    id: 'actions',
    title: 'Take action',
    description:
      'Use Quick Actions to create a new workflow or browse templates. Everything starts here.',
    target: '[data-guide="actions"]',
    placement: 'left',
  },
]

export function getDismissedGuides(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(ONBOARDING_STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function dismissGuide(guideId: string) {
  if (typeof window === 'undefined') return
  try {
    const current = getDismissedGuides()
    if (!current.includes(guideId)) {
      window.localStorage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify([...current, guideId]))
    }
  } catch {
    // ignore storage errors
  }
}

export function isGuideDismissed(guideId: string): boolean {
  return getDismissedGuides().includes(guideId)
}

export function dismissAllGuides() {
  if (typeof window === 'undefined') return
  try {
    const allIds = GUIDE_STEPS.map((step) => step.id)
    window.localStorage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify(allIds))
  } catch {
    // ignore
  }
}

export function getPendingSteps(): GuideStep[] {
  const dismissed = getDismissedGuides()
  return GUIDE_STEPS.filter((step) => !dismissed.includes(step.id))
}

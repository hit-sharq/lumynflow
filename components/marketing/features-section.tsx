import {
  BarChart3,
  ClipboardCheck,
  FileInput,
  Plug,
  UsersRound,
  Workflow,
} from 'lucide-react'
import { BrandGlyph } from '@/components/marketing/brand-glyph'

const FEATURES: {
  icon: React.ComponentType<any> | null
  title: string
  description: string
}[] = [
  {
    icon: Workflow,
    title: 'Workflow automation',
    description: 'Turn repeated steps into workflows that run on triggers, schedules and approvals.',
  },
  {
    icon: null,
    title: 'Guided workflow templates',
    description: 'Start from a ready-made template for common processes and edit every step.',
  },
  {
    icon: ClipboardCheck,
    title: 'Task management',
    description: 'Assign, prioritise and track tasks with owners and due dates for every workflow step.',
  },
  {
    icon: FileInput,
    title: 'Forms and submissions',
    description: 'Collect requests through forms and route each submission to the right people.',
  },
  {
    icon: UsersRound,
    title: 'Team collaboration',
    description: 'Invite members, set roles and keep everyone working from the same record.',
  },
  {
    icon: BarChart3,
    title: 'Analytics and reporting',
    description: 'Monitor execution volume, completion rates and bottlenecks across your workspace.',
  },
  {
    icon: Plug,
    title: 'Integrations',
    description: 'Connect the tools your business already uses so information moves without copying.',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" aria-labelledby="features-heading" className="dash-enter border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">Features</p>
          <h2 id="features-heading" className="mt-2 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Everything needed to run operations with less busywork
          </h2>
        </div>
        <ul className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <li key={feature.title} className="flex flex-col gap-3 bg-card p-6">
              {feature.icon ? (
                <feature.icon aria-hidden className="size-5 text-primary" />
              ) : (
                <BrandGlyph className="size-5" />
              )}
              <h3 className="text-base font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

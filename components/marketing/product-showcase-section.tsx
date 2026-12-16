import { CheckCircle2, ClipboardList, FileText, GitBranch, LayoutDashboard } from 'lucide-react'
import { BrandGlyph } from '@/components/marketing/brand-glyph'

const BAR_HEIGHTS = ['h-6', 'h-10', 'h-8', 'h-14', 'h-11', 'h-16', 'h-9']

function ShowcaseCard({
  id,
  title,
  description,
  children,
}: {
  id: string
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <article aria-labelledby={id} className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5">
      <div className="flex flex-col gap-1">
        <h3 id={id} className="text-base font-semibold text-foreground">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <div className="flex min-h-48 flex-1 flex-col justify-center gap-2 rounded-lg border border-border bg-background p-4">
        {children}
      </div>
    </article>
  )
}

function MockRow({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-xs text-foreground">{children}</div>
}

export function ProductShowcaseSection() {
  return (
    <section id="product" aria-labelledby="product-heading" className="dash-enter mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium text-primary">The product</p>
        <h2 id="product-heading" className="mt-2 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Every part of your operations in one workspace
        </h2>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <ShowcaseCard id="showcase-builder" title="Workflow builder" description="Map triggers, actions and approvals as clear steps you can edit at any time.">
          <MockRow><GitBranch aria-hidden className="size-3.5 text-primary" /> Trigger: new onboarding request</MockRow>
          <MockRow><CheckCircle2 aria-hidden className="size-3.5 text-primary" /> Action: assign onboarding tasks</MockRow>
          <MockRow><CheckCircle2 aria-hidden className="size-3.5 text-muted-foreground" /> Approval: HR manager review</MockRow>
        </ShowcaseCard>

        <ShowcaseCard id="showcase-dashboard" title="Main dashboard" description="See active workflows, pending tasks and submissions at a glance.">
          <div className="grid grid-cols-3 gap-2">
            {['12', '8', '24'].map((value) => (
              <div key={value} className="rounded-md bg-muted px-2 py-3 text-center">
                <p className="text-lg font-semibold text-foreground">{value}</p>
              </div>
            ))}
          </div>
          <div className="flex items-end gap-2 pt-3">
            {BAR_HEIGHTS.map((height, index) => (
              <span key={index} className={`${height} flex-1 rounded-sm bg-primary/70`} />
            ))}
          </div>
        </ShowcaseCard>

        <ShowcaseCard id="showcase-forms" title="Form builder" description="Create intake forms that feed straight into your workflows.">
          <MockRow><FileText aria-hidden className="size-3.5 text-primary" /> Full name</MockRow>
          <MockRow><FileText aria-hidden className="size-3.5 text-primary" /> Leave type</MockRow>
          <MockRow><FileText aria-hidden className="size-3.5 text-primary" /> Attach supporting document</MockRow>
          <span className="mt-1 w-fit rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">Submit request</span>
        </ShowcaseCard>

        <ShowcaseCard id="showcase-tasks" title="Task management" description="Track who owns each task, its priority and when it is due.">
          <MockRow><ClipboardList aria-hidden className="size-3.5 text-primary" /> Review Q4 leave requests</MockRow>
          <MockRow><ClipboardList aria-hidden className="size-3.5 text-primary" /> Approve supplier invoices</MockRow>
          <div className="flex gap-2 text-xs">
            <span className="rounded-full bg-muted px-2 py-0.5 text-muted-foreground">To do</span>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-primary">In review</span>
            <span className="rounded-full bg-muted px-2 py-0.5 text-muted-foreground">Done</span>
          </div>
        </ShowcaseCard>

        <ShowcaseCard id="showcase-ai" title="Workflow templates" description="Start from a template for the process you need, then edit and publish it.">
          <p className="max-w-[85%] self-end rounded-lg bg-primary px-3 py-2 text-xs text-primary-foreground">
            Create an approval flow for leave requests.
          </p>
          <p className="flex max-w-[90%] items-start gap-2 rounded-lg bg-muted px-3 py-2 text-xs text-foreground">
            <BrandGlyph className="mt-0.5 size-3.5 shrink-0" />
            Pulled a 4-step template with manager and HR approval. Review and publish when ready.
          </p>
        </ShowcaseCard>

        <ShowcaseCard id="showcase-overview" title="Team overview" description="Share one source of truth so every member knows what needs attention next.">
          <MockRow><LayoutDashboard aria-hidden className="size-3.5 text-primary" /> Harbor Logistics workspace</MockRow>
          <MockRow><CheckCircle2 aria-hidden className="size-3.5 text-primary" /> 7 pending tasks, 0 overdue</MockRow>
        </ShowcaseCard>
      </div>
    </section>
  )
}

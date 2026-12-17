import type { ReactNode } from 'react'

type PageHeaderProps = {
  title: string
  description?: string
  children?: ReactNode
  eyebrow?: string
}

export function PageHeader({ title, description, children, eyebrow }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-7 sm:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-br from-brand/8 via-transparent to-chart-3/8"
      />
      <div
        aria-hidden
        className="dash-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_100%_at_0%_0%,black,transparent)]"
      />
      <div aria-hidden className="dash-glow pointer-events-none absolute -top-10 -left-10 size-40 bg-brand/25" />
      <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <span
            aria-hidden
            className="mt-1.5 hidden h-12 w-1.5 shrink-0 rounded-full bg-linear-to-b from-brand to-chart-3 sm:block"
          />
          <div className="flex min-w-0 flex-col gap-1.5">
            {eyebrow && (
              <p className="text-xs font-semibold tracking-widest text-brand uppercase">{eyebrow}</p>
            )}
            <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
            {description && (
              <p className="max-w-2xl text-pretty text-sm text-muted-foreground sm:text-base">{description}</p>
            )}
          </div>
        </div>
        {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
      </div>
    </header>
  )
}

import { Building2, Rocket, Users } from 'lucide-react'

const AUDIENCES = [
  {
    icon: Rocket,
    title: 'Small businesses',
    description: 'Replace spreadsheets and chat threads with one place to track requests and approvals.',
  },
  {
    icon: Users,
    title: 'Growing teams',
    description: 'Give every department clear steps, owners and deadlines as headcount increases.',
  },
  {
    icon: Building2,
    title: 'Large organisations',
    description: 'Standardise operations across locations with custom limits and dedicated support.',
  },
]

export function TrustSection() {
  return (
    <section aria-labelledby="trust-heading" className="dash-enter border-y border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="trust-heading" className="text-balance text-3xl font-semibold tracking-tight text-foreground">
            Built for businesses and teams of every size
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Lumyn Flow adapts from a single operator to a multi-site organisation without changing tools.
          </p>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {AUDIENCES.map((audience) => (
            <li
              key={audience.title}
              className="dash-card-hover surface-card flex flex-col gap-3 rounded-2xl border border-border p-6"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <audience.icon aria-hidden className="size-5" />
              </span>
              <h3 className="text-lg font-semibold text-foreground">{audience.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{audience.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

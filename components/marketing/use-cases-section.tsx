const USE_CASES = [
  {
    title: 'Employee onboarding',
    description: 'Assign equipment, accounts and training to each new hire from one checklist.',
  },
  {
    title: 'Leave approvals',
    description: 'Route leave requests to the right manager and update the calendar once approved.',
  },
  {
    title: 'Customer enquiries',
    description: 'Capture every enquiry through a form and assign it to the team that can answer.',
  },
  {
    title: 'Project approvals',
    description: 'Move project budgets and scope changes through review without email chains.',
  },
  {
    title: 'Document requests',
    description: 'Request, receive and verify documents with reminders until each one is complete.',
  },
  {
    title: 'Internal operations',
    description: 'Standardise recurring operational processes and track them to completion.',
  },
]

export function UseCasesSection() {
  return (
    <section id="use-cases" aria-labelledby="use-cases-heading" className="dash-enter border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">Use cases</p>
          <h2 id="use-cases-heading" className="mt-2 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Practical workflows your team can launch this week
          </h2>
        </div>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((useCase) => (
            <li
              key={useCase.title}
              className="dash-card-hover surface-card relative flex flex-col gap-2 rounded-2xl border border-border p-6 pl-8"
            >
              <span
                aria-hidden
                className="absolute left-4 top-6 size-2 rounded-full bg-primary/60 ring-4 ring-primary/10"
              />
              <h3 className="text-base font-semibold text-foreground">{useCase.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{useCase.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

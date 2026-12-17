const STEPS = [
  {
    title: 'Create your workspace',
    description: 'Sign up, name your organisation and invite the people who will run each process.',
  },
  {
    title: 'Build your workflow',
    description: 'Add triggers, tasks and approvals, or start from a template for the first version.',
  },
  {
    title: 'Automate and track your operations',
    description: 'Launch the workflow, follow every task and review results on your dashboard.',
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="dash-enter mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium text-primary">How it works</p>
        <h2 id="how-heading" className="mt-2 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          From first login to automated operations in three steps
        </h2>
      </div>
      <ol className="mt-14 grid gap-6 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <li
            key={step.title}
            className="dash-card-hover surface-card relative flex flex-col gap-3 rounded-2xl border border-border p-6 pt-8"
          >
            <span
              aria-hidden
              className="absolute -top-5 left-6 flex size-10 items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/25"
            >
              {index + 1}
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Step {index + 1}</span>
            <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

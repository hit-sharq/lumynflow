import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    question: 'Do I need an account to explore Lumyn Flow?',
    answer:
      'No. You can browse the homepage and pricing without signing in. Create an account to open your workspace and start building workflows.',
  },
  {
    question: 'How do I create an account?',
    answer:
      'Sign up with your name, work email and a password of at least 8 characters. You can sign in again at any time from the sign-in page.',
  },
  {
    question: 'What is a workflow?',
    answer:
      'A workflow is a set of steps, tasks and approvals that starts from a trigger such as a new form submission. You can build one step by step or describe the process to the AI assistant.',
  },
  {
    question: 'Which AI features are included?',
    answer:
      'The AI workflow assistant is included from the Professional plan and drafts workflows from a plain-language description. You review every draft before it goes live.',
  },
  {
    question: 'What happens when I reach my plan limit?',
    answer:
      'Lumyn Flow shows your remaining workflows, executions and team members. When you reach a limit it blocks the action and offers an upgrade. You are never charged without explicitly confirming.',
  },
  {
    question: 'How does billing work?',
    answer:
      'Paid plans are priced in Kenyan shillings and can be billed monthly or annually. You can upgrade, downgrade or cancel from your billing settings.',
  },
  {
    question: 'Which integrations are supported?',
    answer:
      'Integrations are available from the Professional plan. Enterprise plans can also add custom integrations to connect systems that are specific to your business.',
  },
]

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-medium text-primary">FAQ</p>
          <h2 id="faq-heading" className="mt-2 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Questions, answered
          </h2>
        </div>
        <div className="mt-12 flex flex-col divide-y divide-border rounded-xl border border-border bg-card">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-medium text-foreground [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown aria-hidden className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

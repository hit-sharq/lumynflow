import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const SECTIONS = [
  {
    title: 'Getting started',
    body: 'Sign in, open the workspace, and create a workflow from the Workflows page or the AI Assistant.',
  },
  {
    title: 'Workflows',
    body: 'Workflows are made of steps: trigger, action, condition and approval. Use templates like Leave approval or Expense reimbursement.',
  },
  {
    title: 'Tasks and forms',
    body: 'Tasks move through To do, In progress, In review and Done. Form submissions can be started for review and then approved or rejected.',
  },
  {
    title: 'Billing',
    body: 'Compare plans on the Billing page and manage your workspace plan in Settings.',
  },
]

export default function HelpPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Help &amp; Support</h1>
        <p className="text-sm text-muted-foreground">Answers to common questions.</p>
      </div>
      {SECTIONS.map((section) => (
        <Card key={section.title}>
          <CardHeader>
            <CardTitle>{section.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{section.body}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

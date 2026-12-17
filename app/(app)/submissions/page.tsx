'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useSubmissions } from '@/lib/store'
import { PageHeader } from '@/components/shared/page-header'
import { SUBMISSION_STATUS_LABELS, formatDateTime } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Submission } from '@/lib/types'

export default function SubmissionsPage() {
  const { submissions, updateSubmissionStatus } = useSubmissions()

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Inbox"
        title="Submissions"
        description="Review form submissions as they come in."
      />

      {submissions.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-sm text-muted-foreground">No submissions yet.</CardContent>
        </Card>
      ) : (
        <div className="dash-stagger grid gap-4">
          {submissions.map((submission, index) => (
            <Card
              key={submission.id}
              elevated
              className="dash-card-hover dash-enter relative overflow-hidden"
              data-delay={(index % 9) + 1}
            >
              <div
                aria-hidden
                className={cn(
                  'absolute inset-y-0 left-0 w-1 bg-linear-to-b',
                  submission.status === 'new'
                    ? 'from-brand/70 to-chart-3/70'
                    : submission.status === 'in_review'
                      ? 'from-warning/70 to-chart-5/70'
                      : submission.status === 'approved'
                        ? 'from-success/70 to-chart-4/70'
                        : 'from-muted-foreground/40 to-muted-foreground/10',
                )}
              />
              <CardHeader className="flex-row items-start justify-between gap-4">
                <div className="flex min-w-0 flex-col gap-1">
                  <CardTitle className="truncate">{submission.submitterName}</CardTitle>
                  <p className="truncate text-sm text-muted-foreground">{submission.submitterEmail}</p>
                </div>
                <span
                  className={cn(
                    'dash-chip shrink-0',
                    submission.status === 'new'
                      ? 'bg-brand/10 text-brand'
                      : submission.status === 'in_review'
                        ? 'bg-warning/20 text-warning-foreground'
                        : submission.status === 'approved'
                          ? 'bg-success/15 text-success-foreground'
                          : 'bg-muted text-muted-foreground',
                  )}
                >
                  {SUBMISSION_STATUS_LABELS[submission.status]}
                </span>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span>Form: {submission.formId}</span>
                <span>Submitted {formatDateTime(submission.submittedAt)}</span>
                <div className="ml-auto flex gap-2">
                  {submission.status === 'new' && (
                    <Button size="sm" onClick={() => updateSubmissionStatus(submission.id, 'in_review')}>
                      Start review
                    </Button>
                  )}
                  {submission.status === 'in_review' && (
                    <>
                      <Button size="sm" onClick={() => updateSubmissionStatus(submission.id, 'approved')}>
                        Approve
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => updateSubmissionStatus(submission.id, 'rejected')}>
                        Reject
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useSubmissions } from '@/lib/store'
import { SUBMISSION_STATUS_LABELS, formatDateTime } from '@/lib/format'
import type { Submission } from '@/lib/types'

export default function SubmissionsPage() {
  const { submissions, updateSubmissionStatus } = useSubmissions()

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Submissions</h1>
        <p className="text-sm text-muted-foreground">Review form submissions as they come in.</p>
      </div>

      {submissions.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-sm text-muted-foreground">No submissions yet.</CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {submissions.map((submission) => (
            <Card key={submission.id}>
              <CardHeader className="flex-row items-start justify-between gap-4">
                <div className="flex min-w-0 flex-col gap-1">
                  <CardTitle>{submission.submitterName}</CardTitle>
                  <p className="text-sm text-muted-foreground">{submission.submitterEmail}</p>
                </div>
                <Badge variant="outline">{SUBMISSION_STATUS_LABELS[submission.status]}</Badge>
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

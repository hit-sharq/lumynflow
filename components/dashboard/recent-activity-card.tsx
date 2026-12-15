'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getInitials } from '@/lib/format'
import { useActivity, useMembers } from '@/lib/store'

const ACTOR_TONES = [
  'bg-brand/10 text-brand',
  'bg-info/15 text-info-foreground',
  'bg-success/15 text-success-foreground',
  'bg-warning/20 text-warning-foreground',
]

export function RecentActivityCard() {
  const { members } = useMembers()
  const { activity: events } = useActivity()

  return (
    <Card elevated className="flex h-full flex-col">
      <CardHeader>
        <CardTitle>Recent activity</CardTitle>
        <CardDescription>Latest changes across workflows and tasks</CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        {events.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No activity yet. Changes will appear here.
          </p>
        ) : (
          <ol className="flex flex-col">
            {events.map((event, index) => {
              const actor = members.find((member) => member.id === event.actorId)
              const tone = ACTOR_TONES[index % ACTOR_TONES.length]
              return (
                <li key={event.id} className="flex gap-3 py-2.5 first:pt-0 last:pb-0">
                  <span
                    className={`dash-avatar shrink-0 ${tone}`}
                    style={{ fontSize: '0.6875rem' }}
                    aria-hidden
                  >
                    {actor ? getInitials(actor.name) : '??'}
                  </span>
                  <div className="flex min-w-0 flex-col gap-1">
                    <p className="text-sm leading-snug">
                      <span className="font-medium">{actor?.name ?? 'Someone'}</span>{' '}
                      <span className="text-muted-foreground">{event.text}</span>
                    </p>
                    <time className="text-xs text-muted-foreground">{event.time}</time>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </CardContent>
    </Card>
  )
}

'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getInitials } from '@/lib/format'
import { useActivity, useMembers } from '@/lib/store'

export function RecentActivityCard() {
  const { members } = useMembers()
  const { activity: events } = useActivity()

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Recent activity</CardTitle>
        <CardDescription>Latest changes across workflows and tasks</CardDescription>
      </CardHeader>
      <CardContent>
        {events.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">No activity yet. Changes will appear here.</p>
        ) : (
          <ol className="flex flex-col gap-4">
            {events.map((event) => {
              const actor = members.find((member) => member.id === event.actorId)
              return (
                <li key={event.id} className="flex gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-[11px] font-semibold text-secondary-foreground">
                    {actor ? getInitials(actor.name) : '??'}
                  </span>
                  <div className="flex min-w-0 flex-col gap-0.5">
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

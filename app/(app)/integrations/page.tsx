'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useIntegrations } from '@/lib/store'

type SlackState = { connected: boolean; hasWebhook: boolean }

export default function IntegrationsPage() {
  const { integrations, toggleIntegration } = useIntegrations()
  const [slack, setSlack] = useState<SlackState | null>(null)
  const [webhookUrl, setWebhookUrl] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [connecting, setConnecting] = useState(false)

  useEffect(() => {
    fetch('/api/integrations/slack')
      .then((r) => r.json())
      .then((data: SlackState) => setSlack(data))
      .catch(() => setSlack({ connected: false, hasWebhook: false }))
  }, [])

  async function connectSlack(event: React.FormEvent) {
    event.preventDefault()
    setConnecting(true)
    setMessage(null)
    try {
      const res = await fetch('/api/integrations/slack', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ webhookUrl }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) throw new Error(data?.error || 'Could not connect Slack.')
      setSlack({ connected: true, hasWebhook: true })
      setWebhookUrl('')
      setMessage('Slack connected. New requests will post to your channel.')
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Could not connect Slack.')
    } finally {
      setConnecting(false)
    }
  }

  const slackIntegration = integrations.find((i) => i.id === 'int-slack')

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Integrations</h1>
        <p className="text-sm text-muted-foreground">Connect the tools your workflows can use.</p>
      </div>

      <Card>
        <CardHeader className="flex-row items-start justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-1">
            <CardTitle>Slack</CardTitle>
            <p className="text-sm text-muted-foreground">
              Get notified in a Slack channel when a new request comes in.
            </p>
          </div>
          <Badge variant={slack?.connected ? 'default' : 'outline'}>
            {slack?.connected ? 'Connected' : 'Not connected'}
          </Badge>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {slack?.connected ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm text-muted-foreground">Connected with a webhook.</span>
              <Button
                size="sm"
                variant="outline"
                onClick={async () => {
                  await fetch('/api/integrations/slack/disconnect', { method: 'POST' })
                  setSlack({ connected: false, hasWebhook: false })
                }}
              >
                Disconnect
              </Button>
            </div>
          ) : (
            <form onSubmit={connectSlack} className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex flex-1 flex-col gap-2">
                <Label htmlFor="slack-webhook">Slack Incoming Webhook URL</Label>
                <Input
                  id="slack-webhook"
                  placeholder="https://hooks.slack.com/services/..."
                  value={webhookUrl}
                  onChange={(event) => setWebhookUrl(event.target.value)}
                  required
                />
              </div>
              <Button type="submit" disabled={connecting || !webhookUrl.trim()}>
                {connecting ? 'Connecting…' : 'Connect Slack'}
              </Button>
            </form>
          )}
          {message && <p className="text-sm text-muted-foreground">{message}</p>}
          <p className="text-xs text-muted-foreground">
            Create an incoming webhook in your Slack channel settings and paste the URL above.
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {integrations
          .filter((integration) => integration.id !== 'int-slack')
          .map((integration) => (
            <Card key={integration.id}>
              <CardHeader className="flex-row items-start justify-between gap-4">
                <div className="flex min-w-0 flex-col gap-1">
                  <CardTitle>{integration.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{integration.description}</p>
                </div>
                <Badge variant={integration.connected ? 'default' : 'outline'}>
                  {integration.connected ? 'Connected' : 'Not connected'}
                </Badge>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span>Category: {integration.category}</span>
                <span>{integration.available ? 'Available' : 'Unavailable'}</span>
                <div className="ml-auto">
                  <Button
                    variant={integration.connected ? 'outline' : 'default'}
                    size="sm"
                    disabled={!integration.available}
                    onClick={() => toggleIntegration(integration.id)}
                  >
                    {integration.connected ? 'Disconnect' : 'Connect'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  )
}

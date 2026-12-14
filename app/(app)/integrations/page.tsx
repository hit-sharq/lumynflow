'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useIntegrations } from '@/lib/store'

export default function IntegrationsPage() {
  const { integrations, toggleIntegration } = useIntegrations()

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Integrations</h1>
        <p className="text-sm text-muted-foreground">Connect the tools your workflows can use.</p>
      </div>

      <div className="grid gap-4">
        {integrations.map((integration) => (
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

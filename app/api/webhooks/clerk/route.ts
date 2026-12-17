import { NextResponse } from 'next/server'
import { Webhook } from 'svix'
import type { WebhookEvent } from '@clerk/nextjs/server'
import { execFileSync } from 'child_process'

/**
 * Clerk webhook handler. On `user.created` it provisions a clean tenant for
 * the new user — workspace + member record, no demo data.
 *
 * Requires CLERK_WEBHOOK_SECRET in .env (from the Clerk dashboard's webhook
 * signing secret). Unsigned requests are rejected.
 */
export async function POST(request: Request) {
  const secret = process.env.CLERK_WEBHOOK_SECRET
  if (!secret) {
    return NextResponse.json({ error: 'CLERK_WEBHOOK_SECRET not configured' }, { status: 500 })
  }

  const payload = await request.text()
  const headers = request.headers
  let event: WebhookEvent
  try {
    const wh = new Webhook(secret)
    event = wh.verify(payload, {
      'svix-id': headers.get('svix-id') ?? '',
      'svix-timestamp': headers.get('svix-timestamp') ?? '',
      'svix-signature': headers.get('svix-signature') ?? '',
    }) as unknown as WebhookEvent
  } catch {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  if (event.type === 'user.created') {
    const { id, email_addresses, first_name, last_name } = event.data
    const email = email_addresses.find((e) => e.id === event.data.primary_email_address_id)?.email_address
      ?? email_addresses[0]?.email_address
    if (email) {
      const fullName = [first_name, last_name].filter(Boolean).join(' ') || undefined
      // Delegate to the provisioning script so webhook and manual runs share logic.
      execFileSync('npx', ['tsx', 'scripts/provision-user.ts', id, email, fullName ?? ''].filter(Boolean), {
        cwd: process.cwd(),
        stdio: 'pipe',
      })
    }
  }

  return NextResponse.json({ ok: true })
}

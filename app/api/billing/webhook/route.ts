import { createHmac, timingSafeEqual } from 'node:crypto'
import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withApiHandler, jsonError } from '@/lib/api-handler'
import { getSecretKey, isConfigured, verifyTransaction } from '@/lib/paystack'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function verifySignature(raw: string, signature: string | null): boolean {
  if (!signature) return false
  const expected = createHmac('sha512', getSecretKey()).update(raw).digest('hex')
  const a = Buffer.from(expected, 'utf8')
  const b = Buffer.from(signature, 'utf8')
  if (a.length !== b.length) return false
  return timingSafeEqual(a, b)
}

export const POST = withApiHandler(async (request: Request) => {
  if (!isConfigured()) {
    return jsonError('Payments are not configured.', 503)
  }

  const raw = await request.text()
  const signature = request.headers.get('x-paystack-signature')

  if (!verifySignature(raw, signature)) {
    return jsonError('Invalid signature', 401)
  }

  let event: any
  try {
    event = JSON.parse(raw)
  } catch {
    return jsonError('Invalid payload', 400)
  }

  const eventName = event?.event

  if (eventName === 'transaction.success') {
    const reference = event.data?.reference as string | undefined
    if (reference) {
      // Verify server-side with Paystack (defense in depth) before granting access.
      try {
        const tx = await verifyTransaction(reference)
        if (tx?.status === 'success') {
          const metadata = tx.metadata ?? {}
          const workspaceId = metadata.workspaceId as string | undefined
          const cycle = (metadata.cycle as string | undefined) ?? 'monthly'

          if (workspaceId) {
            const sub = await prisma.subscription.findFirst({
              where: { paystackReference: reference },
            })

            if (sub) {
              const planId = (metadata.planId as string | undefined) ?? sub.plan
              await prisma.subscription.update({
                where: { id: sub.id },
                data: {
                  status: 'ACTIVE',
                  plan: planId,
                  cycle,
                  paystackEmail: tx.customer?.email ?? sub.paystackEmail ?? null,
                  amountKes: tx.amount ? Math.round(tx.amount / 100) : sub.amountKes,
                  currentPeriodEnd: tx.created_at
                    ? new Date(new Date(tx.created_at).getTime() + 1000 * 60 * 60 * 24 * 30)
                    : sub.currentPeriodEnd,
                },
              })

              // Reflect the plan on the workspace.
              await prisma.workspace.update({
                where: { id: workspaceId },
                data: { plan: planId },
              })
            }
          }
        }
      } catch (error) {
        // Log but acknowledge so Paystack doesn't retry endlessly on a transient issue.
        console.error('[paystack] verify failed', reference, error)
      }
    }
  }

  if (eventName === 'subscription.disable' || eventName === 'transaction.failed') {
    const reference = event.data?.reference as string | undefined
    if (reference) {
      const sub = await prisma.subscription.findFirst({ where: { paystackReference: reference } })
      if (sub) {
        await prisma.subscription.update({
          where: { id: sub.id },
          data: { status: eventName === 'subscription.disable' ? 'CANCELED' : 'UNPAID' },
        })
      }
    }
  }

  // Always return 200 so Paystack stops retrying on handled events.
  return NextResponse.json({ received: true })
})

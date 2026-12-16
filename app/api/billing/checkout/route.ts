import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import prisma from '@/lib/db/prisma'
import { withApiHandler, jsonError } from '@/lib/api-handler'
import { isConfigured, initializeTransaction, appUrl } from '@/lib/paystack'
import { PRICING_PLANS } from '@/lib/pricing'

export const runtime = 'nodejs'

const PLAN_PRICE_KES: Record<string, number | null> = Object.fromEntries(
  PRICING_PLANS.map((plan) => [plan.id, plan.monthlyPriceKes]),
)

export const GET = withApiHandler(async () => {
  return jsonError('Method not allowed', 405)
})

export const POST = withApiHandler(async (request: Request) => {
  if (!isConfigured()) {
    return jsonError('Payments are not configured yet. Please contact support.', 503)
  }

  const { userId } = await auth()
  if (!userId) return jsonError('You must be signed in to choose a plan.', 401)

  const userEmail = await emailForUser(userId)
  if (!userEmail || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(userEmail)) {
    return jsonError('Could not determine a valid email for your account. Please update your profile and try again.', 400)
  }

  const body = (await request.json().catch(() => null)) as
    | { planId?: string; cycle?: 'monthly' | 'annual' }
    | null

  const planId = body?.planId
  const cycle = body?.cycle === 'annual' ? 'annual' : 'monthly'

  if (!planId || PLAN_PRICE_KES[planId] === undefined || PLAN_PRICE_KES[planId] === null) {
    return jsonError('Unknown plan.', 400)
  }

  // Find the user's workspace (or create one on first paid checkout).
  const membership = await prisma.workspaceMember.findFirst({
    where: { userId },
    include: { workspace: true },
  })

  const workspace = membership
    ? membership.workspace
    : await prisma.workspace.create({
        data: {
          id: `ws_${userId.slice(0, 12)}_${Date.now()}`,
          name: 'My Workspace',
          slug: `ws-${userId.slice(0, 12)}-${Date.now()}`,
          timezone: 'Africa/Nairobi',
          plan: 'free',
        },
      }).then(async (created) => {
        await prisma.workspaceMember.create({
          data: { workspaceId: created.id, userId, role: 'owner' },
        })
        return created
      })

  // Don't double-charge: if there's already an active subscription for this plan, stop.
  const existing = await prisma.subscription.findFirst({
    where: { workspaceId: workspace.id, status: 'ACTIVE' },
  })
  if (existing && existing.plan === planId) {
    return jsonError('This plan is already active.', 409)
  }

  const baseKes = PLAN_PRICE_KES[planId] as number
  // Annual gives two months free (10 months billed).
  const amountKes = cycle === 'annual' ? baseKes * 10 : baseKes
  const reference = `lumyn_${workspace.id}_${Date.now()}`

  const session = await initializeTransaction({
    email: userEmail,
    amountKes,
    reference,
    callbackUrl: `${appUrl()}/billing?status=success`,
    metadata: {
      workspaceId: workspace.id,
      planId,
      cycle,
      userId,
    },
  })

  // Persist a pending subscription so the webhook can reconcile it.
  await prisma.subscription.create({
    data: {
      workspaceId: workspace.id,
      plan: planId,
      status: 'INCOMPLETE',
      paystackReference: reference,
      amountKes,
      cycle,
    },
  })

  return NextResponse.json({ checkoutUrl: session.authorization_url, reference })
})

async function emailForUser(userId: string): Promise<string> {
  // Prefer the signed-in user's email from Clerk.
  try {
    const { clerkClient } = await import('@clerk/nextjs/server')
    const client = await clerkClient()
    const user = await client.users.getUser(userId)
    const email = user?.primaryEmailAddress?.emailAddress
    if (email) return email
  } catch (error) {
    console.error('[checkout] failed to fetch user email', error)
  }
  // Last-resort: a configured admin/contact email so Paystack always gets a valid one.
  return process.env.BILLING_CONTACT_EMAIL || ''
}

import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withApiHandler, jsonError } from '@/lib/api-handler'
import { auth } from '@clerk/nextjs/server'
import { isAdminUserId } from '@/lib/admin-ids'
import { PRICING_PLANS } from '@/lib/pricing'

async function requireAdmin() {
  const { userId } = await auth()
  if (!userId) {
    if (process.env.NODE_ENV !== 'production') return null
    return jsonError('Unauthorized', 401)
  }
  if (!isAdminUserId(userId)) {
    return jsonError('Forbidden — not an admin', 403)
  }
  return null
}

export const GET = withApiHandler(async () => {
  const rows = await prisma.planPrice.findMany()
  const byId = Object.fromEntries(rows.map((r) => [r.id, r.monthlyPriceKes]))
  // Always return the full plan shape, with DB price overriding the default.
  return NextResponse.json(
    PRICING_PLANS.map((plan) => ({
      id: plan.id,
      name: plan.name,
      monthlyPriceKes: byId[plan.id] ?? plan.monthlyPriceKes,
    })),
  )
})

export const PUT = withApiHandler(async (request: Request) => {
  const denied = await requireAdmin()
  if (denied) return denied

  let body: { prices?: { id: string; monthlyPriceKes: number }[] }
  try {
    body = await request.json()
  } catch {
    return jsonError('Invalid JSON body', 400)
  }

  const prices = body.prices
  if (!Array.isArray(prices)) {
    return jsonError('Expected a prices array', 400)
  }

  for (const entry of prices) {
    const plan = PRICING_PLANS.find((p) => p.id === entry.id)
    if (!plan) return jsonError(`Unknown plan id: ${entry.id}`, 400)
    if (plan.monthlyPriceKes === null) continue // Enterprise is contact-sales
    if (!Number.isInteger(entry.monthlyPriceKes) || entry.monthlyPriceKes < 0) {
      return jsonError(`Invalid price for ${entry.id}`, 400)
    }
    await prisma.planPrice.upsert({
      where: { id: entry.id },
      update: { monthlyPriceKes: entry.monthlyPriceKes, name: plan.name },
      create: { id: entry.id, monthlyPriceKes: entry.monthlyPriceKes, name: plan.name },
    })
  }

  return NextResponse.json({ ok: true })
})

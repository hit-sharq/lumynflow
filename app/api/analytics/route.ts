import { NextResponse } from 'next/server'
import { getAnalyticsSeries } from '@/lib/data/analytics'
import type { DateRange } from '@/lib/data/analytics'
import { withSecureHandler, jsonError } from '@/lib/api-handler'

export const GET = withSecureHandler(async (request, { userId, isAdmin }) => {
  const { searchParams } = new URL(request.url)
  const range = (searchParams.get('range') as DateRange) ?? '30d'

  if (!['7d', '30d', '90d'].includes(range)) {
    return NextResponse.json({ error: 'Invalid range' }, { status: 400 })
  }

  try {
    const series = await getAnalyticsSeries(range)
    return NextResponse.json(series)
  } catch (error) {
    console.error('[api/analytics]', error)
    return NextResponse.json({ error: 'Failed to load analytics' }, { status: 500 })
  }
})

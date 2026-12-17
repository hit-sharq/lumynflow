import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { getAdminUserIds } from '@/lib/admin-ids'
import { rateLimit, getRateLimitKey } from '@/lib/rate-limit'

export type SecureContext = {
  userId: string
  isAdmin: boolean
}

export function jsonError(message: string, status = 500) {
  return NextResponse.json({ error: message }, { status })
}

export function withSecureHandler<
  T extends (
    request: Request,
    ctx: SecureContext,
    params: Record<string, string>,
  ) => Promise<NextResponse>,
>(
  handler: T,
): (request: Request, context: { params: Promise<Record<string, string>> }) => Promise<NextResponse> {
  return (async (request: Request, context: { params: Promise<Record<string, string>> }): Promise<NextResponse> => {
    try {
      const params = await context.params

      // Rate limiting based on IP + route
      const key = getRateLimitKey(request)
      const limit = rateLimit(key, { maxRequests: 100, windowMs: 60 * 1000 }) // 100 req/min
      if (!limit.allowed) {
        return NextResponse.json(
          { error: 'Too many requests. Please slow down.' },
          { status: 429, headers: { 'Retry-After': String(Math.ceil((limit.reset - Date.now()) / 1000)) } },
        )
      }

      const { userId } = await auth()

      if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }

      const isAdmin = getAdminUserIds().includes(userId)

      return await handler(request, { userId, isAdmin }, params)
    } catch (error) {
      let pathname = 'unknown'
      try {
        pathname = new URL(request.url).pathname
      } catch {}
      console.error('[api]', request.method, pathname, error)
      return jsonError('Something went wrong on our end. Please try again.', 500)
    }
  }) as (request: Request, context: { params: Promise<Record<string, string>> }) => Promise<NextResponse>
}

export function requireAdmin(ctx: SecureContext): NextResponse | null {
  if (!ctx.isAdmin) {
    return NextResponse.json({ error: 'Forbidden: admin access required' }, { status: 403 })
  }
  return null
}

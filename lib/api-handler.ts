import { NextResponse } from 'next/server'

export type ApiContext = { request: Request }

export function jsonError(message: string, status = 500, details?: unknown) {
  return NextResponse.json({ error: message, details }, { status })
}

export function withApiHandler<T extends (request: Request, context: any) => Promise<NextResponse>>(
  handler: T,
): T {
  return (async (request: Request, context: any) => {
    try {
      return await handler(request, context)
    } catch (error) {
      console.error('[api]', request.method, request.url, error)
      const message = error instanceof Error ? error.message : 'Internal server error'
      // Never leak internals to the client in production.
      const isDev = process.env.NODE_ENV !== 'production'
      return jsonError(isDev ? message : 'Internal server error', 500, isDev ? { message } : undefined)
    }
  }) as T
}

import { NextResponse } from 'next/server'

export type ApiContext = { request: Request }

export function jsonError(message: string, status = 500) {
  return NextResponse.json({ error: message }, { status })
}

export function withApiHandler<T extends (request: Request, context: any) => Promise<NextResponse>>(
  handler: T,
): T {
  return (async (request: Request, context: any) => {
    try {
      return await handler(request, context)
    } catch (error) {
      // Log the real cause server-side; return only a generic, non-revealing message.
      console.error('[api]', request.method, new URL(request.url).pathname, error)
      return jsonError('Something went wrong on our end. Please try again.', 500)
    }
  }) as T
}

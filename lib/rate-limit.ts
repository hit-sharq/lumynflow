type TokenBucket = {
  tokens: number
  lastRefill: number
}

const buckets = new Map<string, TokenBucket>()
const CLEANUP_INTERVAL_MS = 60 * 60 * 1000 // 1 hour

let lastCleanup = Date.now()

function cleanup() {
  const now = Date.now()
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) return
  lastCleanup = now
  const cutoff = now - CLEANUP_INTERVAL_MS
  for (const [key, bucket] of buckets.entries()) {
    if (bucket.lastRefill < cutoff) {
      buckets.delete(key)
    }
  }
}

// Simple token bucket rate limiter
// maxRequests: how many requests per windowMs
export function rateLimit(
  identifier: string,
  { maxRequests = 60, windowMs = 60 * 1000 }: { maxRequests?: number; windowMs?: number } = {},
): { allowed: boolean; remaining: number; reset: number } {
  cleanup()

  const now = Date.now()
  const existing = buckets.get(identifier)

  let bucket: TokenBucket
  if (!existing || now - existing.lastRefill > windowMs) {
    bucket = { tokens: maxRequests, lastRefill: now }
  } else {
    bucket = existing
  }

  const elapsed = now - bucket.lastRefill
  const refillAmount = Math.floor((elapsed / windowMs) * maxRequests)
  if (refillAmount > 0) {
    bucket.tokens = Math.min(maxRequests, bucket.tokens + refillAmount)
    bucket.lastRefill = now
  }

  buckets.set(identifier, bucket)

  if (bucket.tokens <= 0) {
    return { allowed: false, remaining: 0, reset: bucket.lastRefill + windowMs }
  }

  bucket.tokens -= 1
  buckets.set(identifier, bucket)

  return { allowed: true, remaining: bucket.tokens - 1, reset: bucket.lastRefill + windowMs }
}

export function getRateLimitKey(request: Request): string {
  try {
    const forwarded = request.headers.get('x-forwarded-for')
    const ip = forwarded ? forwarded.split(',')[0].trim() : 'unknown'
    const url = new URL(request.url).pathname
    return `rl:${ip}:${url}`
  } catch {
    return 'rl:unknown:unknown'
  }
}

const PAYSTACK_BASE = 'https://api.paystack.co'

export function getSecretKey(): string {
  const key = process.env.PAYSTACK_SECRET_KEY
  if (!key) {
    throw new Error('PAYSTACK_SECRET_KEY is not configured')
  }
  return key
}

export function isConfigured(): boolean {
  return Boolean(process.env.PAYSTACK_SECRET_KEY)
}

export function appUrl(): string {
  return (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000').replace(/\/$/, '')
}

/**
 * Paystack expects the amount in the currency's smallest unit.
 * For NGN that is kobo (×100); for KES the convention depends on account
 * configuration — verify with your Paystack dashboard before going live.
 */
export function toPaystackAmount(kes: number): number {
  return Math.round(kes * 100)
}

type PaystackResponse<T> = { status: boolean; message?: string; data: T }

type PaystackRequestOptions = {
  method?: 'GET' | 'POST'
  body?: unknown
}

async function paystackRequest<T>(
  path: string,
  options: PaystackRequestOptions = {},
): Promise<T> {
  const res = await fetch(`${PAYSTACK_BASE}${path}`, {
    method: options.method ?? 'GET',
    headers: {
      Authorization: `Bearer ${getSecretKey()}`,
      'Content-Type': 'application/json',
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  const payload = (await res.json().catch(() => ({}))) as PaystackResponse<T>

  if (!res.ok || !payload.status) {
    throw new Error(payload.message || `Paystack request failed (${res.status})`)
  }

  return payload.data
}

export type InitializeTransactionResult = {
  authorization_url: string
  access_code: string
  reference: string
}

export function initializeTransaction(input: {
  email: string
  amountKes: number
  reference: string
  metadata?: Record<string, unknown>
  callbackUrl?: string
}): Promise<InitializeTransactionResult> {
  return paystackRequest<InitializeTransactionResult>('/transaction/initialize', {
    method: 'POST',
    body: {
      email: input.email,
      amount: toPaystackAmount(input.amountKes),
      reference: input.reference,
      metadata: input.metadata,
      callback_url: input.callbackUrl,
    },
  })
}

export async function verifyTransaction(reference: string): Promise<any> {
  return paystackRequest<any>(`/transaction/verify/${encodeURIComponent(reference)}`)
}

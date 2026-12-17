'use client'

import useSWR from 'swr'
import type { LivePrices } from '@/lib/pricing'
import { defaultPriceMap } from '@/lib/pricing'

const fetcher = (url: string) => fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(r.status)))

/**
 * Live subscription prices, editable by admins. Falls back to the built-in
 * defaults while loading or if the fetch fails, so pricing pages always
 * render something sensible.
 */
export function useLivePricing() {
  const { data, mutate } = useSWR<LivePrices>('/api/admin/pricing', fetcher, {
    fallbackData: defaultPriceMap(),
  })
  return { prices: data ?? defaultPriceMap(), refresh: mutate }
}

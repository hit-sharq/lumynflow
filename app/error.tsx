'use client'

import { useEffect } from 'react'
import { AlertTriangle, WifiOff } from 'lucide-react'
import { ErrorView } from '@/components/shared/error-view'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Report to an error sink in production; the digest stays server-side.
    console.error(error)
  }, [error])

  return (
    <ErrorView
      icon={AlertTriangle}
      eyebrow="Something went wrong"
      title="We hit a snag"
      description="An unexpected error stopped this page from loading. Your data is safe — give it another go, or head back to your dashboard."
      primary={{ label: 'Try again', onClick: reset }}
      secondary={{ label: 'Go to dashboard', href: '/dashboard' }}
    />
  )
}

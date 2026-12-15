import type { Metadata } from 'next'
import { AlertTriangle } from 'lucide-react'
import { ErrorView } from '@/components/shared/error-view'

export const metadata: Metadata = {
  title: 'Page not found | Lumyn Flow',
  description: 'The page you were looking for could not be found.',
}

export default function NotFound() {
  return (
    <ErrorView
      icon={AlertTriangle}
      eyebrow="Page not found"
      title="We can't find that page"
      description="The link may be outdated or the page may have moved. Check the address or head back to your dashboard."
      primary={{ label: 'Back to dashboard', href: '/dashboard' }}
      secondary={{ label: 'Go home', href: '/' }}
    />
  )
}

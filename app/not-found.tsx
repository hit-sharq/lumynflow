import type { Metadata } from 'next'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { BrandGlyph } from '@/components/marketing/brand-glyph'

export const metadata: Metadata = {
  title: 'Page not found | Lumyn Flow',
}

export default function NotFound() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-muted">
          <BrandGlyph className="size-8 rounded-lg" />
        </div>
        <p className="mt-4 text-5xl font-semibold tabular-nums tracking-tight">404</p>
        <h1 className="mt-2 text-xl font-semibold tracking-tight">This page not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The link may be broken, or the page may have moved.
        </p>
        <div className="mt-6 flex items-center justify-center gap-2">
          <Link href="/dashboard" className={buttonVariants({})}>
            Back to dashboard
          </Link>
          <Link href="/" className={buttonVariants({ variant: 'outline' })}>
            Go home
          </Link>
        </div>
      </div>
    </div>
  )
}

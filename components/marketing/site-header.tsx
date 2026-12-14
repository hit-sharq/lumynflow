import Link from 'next/link'
import { auth } from '@clerk/nextjs/server'
import { Menu } from 'lucide-react'
import { BrandMark } from '@/components/marketing/brand-mark'
import { PillLink } from '@/components/marketing/pill-link'

const NAV_LINKS = [
  { href: '#product', label: 'Product' },
  { href: '#features', label: 'Features' },
  { href: '#use-cases', label: 'Solutions' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'Resources' },
]

export async function SiteHeader() {
  const { userId } = await auth()
  const primaryAction = userId
    ? { href: '/dashboard', label: 'Open dashboard' }
    : { href: '/sign-up', label: 'Get started' }

  return (
    <header className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
      <BrandMark className="text-white" />

      <nav aria-label="Primary" className="hidden lg:block">
        <ul className="flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm font-medium text-white/80 transition-colors hover:text-white">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="hidden items-center gap-6 lg:flex">
        {!userId && (
          <Link href="/sign-in" className="whitespace-nowrap text-sm font-medium text-white/80 transition-colors hover:text-white">
            Sign in
          </Link>
        )}
        <PillLink href={primaryAction.href}>{primaryAction.label}</PillLink>
      </div>

      <details className="group relative lg:hidden">
        <summary
          aria-label="Open navigation menu"
          className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full border border-white/30 text-white [&::-webkit-details-marker]:hidden"
        >
          <Menu aria-hidden className="size-5" />
        </summary>
        <div className="absolute right-0 top-12 flex w-64 flex-col gap-1 rounded-2xl border border-border bg-card p-3 text-foreground shadow-xl">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="rounded-md px-3 py-2 text-sm hover:bg-muted">
              {link.label}
            </a>
          ))}
          <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
            {!userId && (
              <Link href="/sign-in" className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted">
                Sign in
              </Link>
            )}
            <Link
              href={primaryAction.href}
              className="rounded-full bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground"
            >
              {primaryAction.label}
            </Link>
          </div>
        </div>
      </details>
    </header>
  )
}

import Link from 'next/link'
import { BrandMark } from '@/components/marketing/brand-mark'

const FOOTER_GROUPS = [
  {
    title: 'Product',
    links: [
      { href: '#features', label: 'Features' },
      { href: '#use-cases', label: 'Use cases' },
      { href: '#pricing', label: 'Pricing' },
    ],
  },
  {
    title: 'Resources',
    links: [{ href: '#faq', label: 'FAQ' }],
  },
  {
    title: 'Support',
    links: [{ href: 'mailto:support@lumyn.example', label: 'Contact support' }],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy policy' },
      { href: '/terms', label: 'Terms of service' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_repeat(4,1fr)]">
        <div className="flex flex-col gap-4">
          <BrandMark />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Workflows, tasks, approvals and operations in one intelligent workspace.
          </p>
        </div>
        {FOOTER_GROUPS.map((group) => (
          <nav key={group.title} aria-label={group.title} className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-foreground">{group.title}</p>
            <ul className="flex flex-col gap-2">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-6 text-sm text-muted-foreground sm:px-6">
          Built by Lumyn Technologies. Lumyn Flow is a product of Lumyn Technologies.
        </p>
      </div>
    </footer>
  )
}

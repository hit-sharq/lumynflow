import Link from 'next/link'
import { cn } from '@/lib/utils'

export function BrandGlyph({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg',
        className,
      )}
    >
      <svg viewBox="0 0 64 64" className="size-full" role="img" aria-label="Lumyn Flow logo">
        <defs>
          <linearGradient id="lumyn-brand" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5b4bff" />
            <stop offset="1" stopColor="#2f2a8a" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#lumyn-brand)" />
        <g fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 18h24" />
          <path d="M20 32h16" />
          <path d="M20 46h24" />
        </g>
        <circle cx="44" cy="18" r="4.5" fill="#ffffff" />
        <circle cx="36" cy="32" r="4.5" fill="#ffffff" />
        <circle cx="44" cy="46" r="4.5" fill="#ffffff" />
      </svg>
    </span>
  )
}

export function BrandLink({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn('inline-flex items-center gap-2.5 whitespace-nowrap font-semibold tracking-tight', className)}
    >
      <BrandGlyph className="size-6" />
      Lumyn Flow
    </Link>
  )
}

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function PillLink({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-card py-1.5 pl-5 pr-1.5 text-sm font-medium text-foreground transition-colors hover:bg-card/90',
        className,
      )}
    >
      {children}
      <span
        aria-hidden
        className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-0.5"
      >
        <ArrowRight className="size-4" />
      </span>
    </Link>
  )
}

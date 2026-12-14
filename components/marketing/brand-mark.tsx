import Link from 'next/link'
import { cn } from '@/lib/utils'

export function BrandMark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn('inline-flex items-center gap-2.5 whitespace-nowrap text-base font-semibold tracking-tight', className)}
    >
      <span aria-hidden className="size-6 rounded-full border-[5px] border-current" />
      Lumyn Flow
    </Link>
  )
}

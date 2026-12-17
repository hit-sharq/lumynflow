import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type UpgradePromptProps = {
  variant: 'sidebar' | 'brand'
  title: string
  description: string
  actionLabel: string
}

const VARIANT_CLASSES: Record<UpgradePromptProps['variant'], string> = {
  sidebar: 'bg-sidebar-accent text-sidebar-accent-foreground',
  brand: 'bg-linear-to-br from-brand to-sidebar text-brand-foreground',
}

export function UpgradePrompt({ variant, title, description, actionLabel }: UpgradePromptProps) {
  return (
    <section className={cn('relative isolate flex flex-col gap-4 overflow-hidden rounded-2xl p-4', VARIANT_CLASSES[variant])}>
      <div aria-hidden className="dash-grid absolute inset-0 opacity-30" />
      <div aria-hidden className="dash-glow absolute -right-8 -top-8 size-32 bg-chart-3/60" />
      <div className="relative z-10 flex flex-col gap-1">
        <p className="text-sm font-semibold text-balance">{title}</p>
        <p className="text-xs leading-relaxed text-pretty opacity-80">{description}</p>
      </div>
      <Link
        href="/billing"
        className={buttonVariants({
          variant: 'secondary',
          size: 'sm',
          className: 'relative z-10 w-full',
        })}
      >
        {actionLabel}
        <ArrowRight aria-hidden />
      </Link>
    </section>
  )
}

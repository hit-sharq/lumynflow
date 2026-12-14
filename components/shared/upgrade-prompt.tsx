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
    <section className={cn('flex flex-col gap-4 rounded-xl p-4', VARIANT_CLASSES[variant])}>
      <div className="flex flex-col gap-1">
        <p className="text-sm font-semibold text-balance">{title}</p>
        <p className="text-xs leading-relaxed text-pretty opacity-80">{description}</p>
      </div>
      <Link href="/billing" className={buttonVariants({ variant: 'secondary', size: 'sm', className: 'w-full' })}>
        {actionLabel}
        <ArrowRight aria-hidden />
      </Link>
    </section>
  )
}

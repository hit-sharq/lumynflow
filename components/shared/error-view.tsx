import Link from 'next/link'
import { AlertTriangle, ArrowLeft, RefreshCw } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { BrandGlyph } from '@/components/marketing/brand-glyph'
import { cn } from '@/lib/utils'

type ErrorViewProps = {
  icon?: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
  eyebrow?: string
  title: string
  description: string
  primary?: { label: string; href?: string; onClick?: () => void; variant?: 'default' | 'outline' }
  secondary?: { label: string; href: string }
  className?: string
}

function ActionButton({
  label,
  href,
  onClick,
  variant = 'default',
}: {
  label: string
  href?: string
  onClick?: () => void
  variant?: 'default' | 'outline'
}) {
  const cls = buttonVariants({ variant, className: 'gap-2' })
  if (href) {
    return (
      <Link href={href} className={cls}>
        {label}
      </Link>
    )
  }
  return (
    <button onClick={onClick} className={cls} type="button">
      {label}
    </button>
  )
}

export function ErrorView({
  icon: Icon,
  eyebrow = 'Something went wrong',
  title,
  description,
  primary,
  secondary,
  className,
}: ErrorViewProps) {
  const IconComponent = Icon ?? AlertTriangle
  return (
    <div
      className={cn(
        'relative isolate flex min-h-svh items-center justify-center overflow-hidden bg-background px-4 py-12',
        className,
      )}
    >
      <div aria-hidden className="dash-glow absolute -left-24 -top-24 size-80 bg-brand/20" />
      <div aria-hidden className="dash-glow absolute -bottom-24 -right-24 size-80 bg-info/20" />

      <div className="relative w-full max-w-md text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-brand/15 to-chart-3/15 text-brand ring-1 ring-brand/15">
          <IconComponent className="size-7" aria-hidden />
        </div>

        <p className="mt-5 text-xs font-semibold tracking-widest text-muted-foreground uppercase">{eyebrow}</p>
        <h1 className="mt-1 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
        <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">{description}</p>

        {(primary || secondary) && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {primary && (
              <ActionButton
                label={primary.label}
                href={primary.href}
                onClick={primary.onClick}
                variant={primary.variant ?? 'default'}
              />
            )}
            {secondary && (
              <ActionButton label={secondary.label} href={secondary.href} variant="outline" />
            )}
          </div>
        )}

        <div className="mt-8 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <BrandGlyph className="size-4 rounded" />
          <span>Lumyn Flow</span>
        </div>
      </div>
    </div>
  )
}

export function ErrorActions({
  onRetry,
  retryLabel = 'Try again',
  goHref = '/dashboard',
  goLabel = 'Go to dashboard',
}: {
  onRetry?: () => void
  retryLabel?: string
  goHref?: string
  goLabel?: string
}) {
  return (
    <>
      {onRetry && (
        <ActionButton label={retryLabel} onClick={onRetry} variant="default" />
      )}
      <ActionButton label={goLabel} href={goHref} variant="outline" />
    </>
  )
}

export function ErrorIcon({
  className,
  tone = 'default',
}: {
  className?: string
  tone?: 'default' | 'info' | 'success'
}) {
  const tones = {
    default: 'from-brand/15 to-chart-3/15 text-brand ring-brand/15',
    info: 'from-info/15 to-chart-2/15 text-info ring-info/15',
    success: 'from-success/15 to-chart-4/15 text-success ring-success/15',
  }
  const Icon = tone === 'success' ? RefreshCw : AlertTriangle
  return (
    <div
      className={cn(
        'mx-auto flex size-14 items-center justify-center rounded-2xl bg-linear-to-br ring-1',
        tones[tone],
        className,
      )}
    >
      <Icon className="size-7" aria-hidden />
    </div>
  )
}

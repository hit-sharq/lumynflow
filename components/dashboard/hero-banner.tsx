import { ArrowRight, Sparkles } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'

export function HeroBanner() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-48 overflow-hidden rounded-2xl bg-linear-to-br from-brand to-sidebar text-brand-foreground"
    >
      <div className="relative z-10 flex max-w-md flex-col justify-center gap-4 p-6 sm:p-8">
        <h2 id="hero-title" className="flex items-center gap-2 text-xl font-semibold tracking-tight text-balance sm:text-2xl">
          <Sparkles className="size-5 shrink-0" aria-hidden />
          Supercharge your productivity
        </h2>
        <p className="text-sm leading-relaxed text-pretty opacity-85 sm:text-base">
          Let AI create the perfect workflow for you in seconds.
        </p>
        <Link href="/ai-assistant" className={buttonVariants({ variant: 'secondary', className: 'w-fit' })}>
          Try AI Assistant
          <ArrowRight aria-hidden />
        </Link>
      </div>
      <div aria-hidden className="absolute inset-y-0 right-0 w-1/2 opacity-60 sm:opacity-100">
        <Image src="/images/dashboard-hero.png" alt="" fill sizes="50vw" className="object-cover object-right" />
      </div>
    </section>
  )
}

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function FinalCtaSection() {
  return (
    <section aria-labelledby="final-cta-heading" className="dash-enter mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="flex flex-col items-center gap-6 rounded-2xl border border-border bg-primary px-6 py-16 text-center text-primary-foreground sm:px-12">
        <h2 id="final-cta-heading" className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Less busywork. More meaningful work.
        </h2>
        <p className="max-w-xl text-pretty leading-relaxed opacity-90">
          Start with the free plan and bring your first workflow online today.
        </p>
        <Button size="lg" variant="secondary" nativeButton={false} render={<Link href="/sign-up" />}>
          Get started for free
          <ArrowRight aria-hidden />
        </Button>
      </div>
    </section>
  )
}

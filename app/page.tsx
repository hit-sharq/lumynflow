import type { Metadata } from 'next'
import { FaqSection } from '@/components/marketing/faq-section'
import { FeaturesSection } from '@/components/marketing/features-section'
import { FinalCtaSection } from '@/components/marketing/final-cta-section'
import { HeroSection } from '@/components/marketing/hero-section'
import { HowItWorksSection } from '@/components/marketing/how-it-works-section'
import { PricingSection } from '@/components/marketing/pricing-section'
import { ProductShowcaseSection } from '@/components/marketing/product-showcase-section'
import { SiteFooter } from '@/components/marketing/site-footer'
import { SiteHeader } from '@/components/marketing/site-header'
import { TrustSection } from '@/components/marketing/trust-section'
import { UseCasesSection } from '@/components/marketing/use-cases-section'

export const metadata: Metadata = {
  title: 'Lumyn Flow | Workflow automation for business teams',
  description:
    'Bring workflows, tasks, approvals and business operations together in one intelligent workspace. Start free.',
}

export default function HomePage() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <main id="main-content" className="flex flex-1 flex-col">
        <div className="hero-backdrop text-white">
          <SiteHeader />
          <HeroSection />
        </div>
        <TrustSection />
        <ProductShowcaseSection />
        <FeaturesSection />
        <HowItWorksSection />
        <UseCasesSection />
        <PricingSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </div>
  )
}

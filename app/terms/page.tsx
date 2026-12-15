import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service | Lumyn Flow',
  description: 'The rules for using Lumyn Flow.',
}

export default function TermsPage() {
  return (
    <main id="main-content" className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">Terms of Service</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: December 2026</p>

      <div className="mt-8 flex flex-col gap-6 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="text-base font-semibold text-foreground">Using the service</h2>
          <p>
            You agree to use Lumyn Flow lawfully and responsibly. You are responsible for the content you
            create and for the activity of accounts you provide credentials for.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-foreground">Accounts</h2>
          <p>
            You must provide accurate information and keep account credentials secure. You are responsible
            for actions taken under your account.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-foreground">Plans and payments</h2>
          <p>
            Paid plans are subject to the pricing and terms presented at checkout, processed by our payment
            provider. Payments are non-refundable except where required by law or as stated at checkout.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-foreground">Acceptable use</h2>
          <p>
            Do not misuse the service, attempt unauthorized access, or use it to violate any law or
            someone else&apos;s rights.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-foreground">Limitation of liability</h2>
          <p>
            To the maximum extent permitted by law, Lumyn Flow is provided &quot;as is&quot; and we are not
            liable for indirect or incidental losses arising from use of the service.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-foreground">Changes</h2>
          <p>
            We may update these terms. Continued use of the service after changes take effect means acceptance.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-foreground">Contact</h2>
          <p>
            Questions? Email{' '}
            <a href="mailto:support@lumyn.example" className="text-primary underline-offset-4 hover:underline">
              support@lumyn.example
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  )
}

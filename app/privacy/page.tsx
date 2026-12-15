import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Lumyn Flow',
  description: 'How Lumyn Flow collects, uses and protects your information.',
}

export default function PrivacyPage() {
  return (
    <main id="main-content" className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: December 2026</p>

      <div className="mt-8 flex flex-col gap-6 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="text-base font-semibold text-foreground">What we collect</h2>
          <p>
            We collect information you provide when you use Lumyn Flow, such as your name, email address,
            workspace details, the workflows, tasks, forms and submissions you create, and any messages you
            send us. We also collect standard technical information like IP address, browser type and
            usage data.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-foreground">How we use it</h2>
          <p>
            We use your information to operate the service, collaborate in your workspace, process payments,
            send important notifications, and improve the product. We do not sell your personal information.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-foreground">Sharing</h2>
          <p>
            We share information only with service providers who help us run the platform (for example,
            hosting, authentication and payments), where required by law, or when you ask us to.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-foreground">Storage and security</h2>
          <p>
            Data is stored in secure infrastructure and protected with reasonable technical and organizational
            measures. No system is completely secure, but we work to protect your information.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-foreground">Your rights</h2>
          <p>
            Depending on your location, you may have rights to access, correct, export or delete your personal
            data. Contact us and we will help you exercise your rights.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-foreground">Contact</h2>
          <p>
            Questions about this policy? Email{' '}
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

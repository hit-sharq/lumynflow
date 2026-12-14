import { SignIn, SignUp } from '@clerk/nextjs'
import { BrandMark } from '@/components/marketing/brand-mark'

type AuthMode = 'sign-in' | 'sign-up'

const PILLARS = [
  'Workflows, tasks and approvals in one workspace',
  'AI-assisted automation from a plain-language prompt',
  'Integrations with Slack, HubSpot and more',
]

const appearance = {
  variables: {
    colorPrimary: 'oklch(0.55 0.23 282)',
    colorText: 'oklch(0.23 0.05 268)',
    colorTextSecondary: 'oklch(0.55 0.02 268)',
    colorBackground: '#ffffff',
    colorInputBackground: '#ffffff',
    colorInputText: 'oklch(0.23 0.05 268)',
    borderRadius: '0.625rem',
    fontFamily: 'inherit',
  },
}

export function AuthForm({ mode }: { mode: AuthMode }) {
  return (
    <main className="flex min-h-svh flex-col bg-background lg:grid lg:grid-cols-2">
      <div className="relative hidden flex-1 flex-col justify-between overflow-hidden bg-linear-to-br from-brand to-sidebar p-12 text-brand-foreground lg:flex">
        <BrandMark className="text-brand-foreground" />
        <div className="flex max-w-lg flex-col gap-6">
          <h2 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-white">
            Automate your workflows and scale delivery
          </h2>
          <p className="text-base leading-relaxed text-white/75">
            Lumyn Flow connects approvals, tasks and operations in one workspace, so work keeps
            moving without manual follow-up.
          </p>
          <ul className="flex flex-col gap-3">
            {PILLARS.map((pillar) => (
              <li key={pillar} className="flex items-center gap-3 text-sm leading-relaxed text-white/85">
                <span aria-hidden className="size-2 rounded-full bg-white/80" />
                {pillar}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-white/60">Built by Lumyn Technologies</p>
      </div>

      <div className="flex flex-1 items-center justify-center p-6 sm:p-10">
        {mode === 'sign-in' ? (
          <SignIn
            routing="path"
            path="/sign-in"
            signUpUrl="/sign-up"
            fallbackRedirectUrl="/dashboard"
            appearance={appearance}
          />
        ) : (
          <SignUp
            routing="path"
            path="/sign-up"
            signInUrl="/sign-in"
            fallbackRedirectUrl="/dashboard"
            appearance={appearance}
          />
        )}
      </div>
    </main>
  )
}

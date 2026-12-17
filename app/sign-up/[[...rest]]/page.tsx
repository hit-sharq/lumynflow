import type { Metadata } from 'next'
import { SignUp } from '@clerk/nextjs'
import { AuthShell } from '@/components/auth/auth-shell'

export const metadata: Metadata = {
  title: 'Create account | Lumyn Flow',
  robots: { index: false, follow: false },
}

/**
 * Catch-all covering BOTH /sign-up and /sign-up/sso-callback (required by
 * Clerk's path-based routing: the SSO flow redirects through /sso-callback
 * and this file catches it so the SignUp component finishes the handshake).
 */
export default function SignUpCatchAllPage() {
  return (
    <AuthShell mode="sign-up">
      <SignUp
        routing="path"
        path="/sign-up"
        signInUrl="/sign-in"
        fallbackRedirectUrl="/dashboard"
      />
    </AuthShell>
  )
}

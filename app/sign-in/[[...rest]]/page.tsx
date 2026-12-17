import type { Metadata } from 'next'
import { SignIn } from '@clerk/nextjs'
import { AuthShell } from '@/components/auth/auth-shell'

export const metadata: Metadata = {
  title: 'Sign in | Lumyn Flow',
  robots: { index: false, follow: false },
}

/**
 * Catch-all covering BOTH /sign-in and /sign-in/sso-callback (required by
 * Clerk's path-based routing: the SSO flow redirects through /sso-callback
 * and this file catches it so the SignIn component finishes the handshake).
 */
export default function SignInCatchAllPage() {
  return (
    <AuthShell mode="sign-in">
      <SignIn
        routing="path"
        path="/sign-in"
        signUpUrl="/sign-up"
        fallbackRedirectUrl="/dashboard"
      />
    </AuthShell>
  )
}

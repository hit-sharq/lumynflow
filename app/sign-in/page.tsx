import type { Metadata } from 'next'
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { AuthForm } from '@/components/auth/auth-form'

export const metadata: Metadata = {
  title: 'Sign in | Lumyn Flow',
  description: 'Sign in to your Lumyn Flow workspace.',
  robots: { index: false, follow: false },
}

export default async function SignInPage() {
  const { userId } = await auth()
  if (userId) redirect('/dashboard')

  return <AuthForm mode="sign-in" />
}

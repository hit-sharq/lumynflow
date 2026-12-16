import type { Metadata } from 'next'
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { AuthForm } from '@/components/auth/auth-form'

export const metadata: Metadata = {
  title: 'Create account | Lumyn Flow',
  description: 'Create your free Lumyn Flow workspace.',
  robots: { index: false, follow: false },
}

export default async function SignUpPage() {
  const { userId } = await auth()
  if (userId) redirect('/dashboard')

  return <AuthForm mode="sign-up" />
}

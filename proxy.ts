import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

const isProtectedRoute = createRouteMatcher([
  '/dashboard(.*)',
  '/workflows(.*)',
  '/tasks(.*)',
  '/forms(.*)',
  '/submissions(.*)',
  '/customers(.*)',
  '/team(.*)',
  '/analytics(.*)',
  '/integrations(.*)',
  '/settings(.*)',
  '/billing(.*)',
  '/ai-assistant(.*)',
  '/help(.*)',
])

const handler = clerkMiddleware(
  async (auth, req) => {
    if (isProtectedRoute(req)) {
      await auth.protect()
    }
  },
  { signInUrl: '/sign-in', signUpUrl: '/sign-up' },
)

export const proxy = handler
export default handler

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
}

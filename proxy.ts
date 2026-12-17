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
  '/api/members(.*)',
  '/api/workflows(.*)',
  '/api/tasks(.*)',
  '/api/forms(.*)',
  '/api/submissions(.*)',
  '/api/customers(.*)',
  '/api/workspaces(.*)',
  '/api/activity(.*)',
  '/api/notifications(.*)',
  '/api/integrations(.*)',
  '/api/admin(.*)',
  '/api/analytics(.*)',
  '/api/billing(.*)',
  '/api/members/invite(.*)',
])

export default clerkMiddleware(
  async (auth, req) => {
    if (isProtectedRoute(req)) {
      await auth.protect()
    }
  },
  { signInUrl: '/sign-in', signUpUrl: '/sign-up' },
)

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
}

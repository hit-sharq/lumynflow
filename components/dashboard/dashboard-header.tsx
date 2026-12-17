'use client'

export function DashboardHeader() {
  return (
    <header className="flex flex-col gap-1">
      <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Overview</h1>
      <p className="text-sm text-muted-foreground sm:text-base">Here&apos;s what&apos;s happening with your workflows today.</p>
    </header>
  )
}

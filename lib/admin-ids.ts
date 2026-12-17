/**
 * Admin allowlist from env.
 *
 * ADMIN_USER_IDS is a comma-separated list of Clerk user ids, e.g.
 *   ADMIN_USER_IDS=user_abc123,user_def456
 *
 * Checked on the server (API routes, layout) — never trust a client claim.
 * In dev-without-auth every request is treated as admin so the pages can be
 * built and tested; production requires an id in this list.
 */
export function getAdminUserIds(): string[] {
  const raw = process.env.ADMIN_USER_IDS ?? ''
  return raw
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean)
}

export function isAdminUserId(userId: string | null | undefined): boolean {
  if (!userId) return false
  return getAdminUserIds().includes(userId)
}

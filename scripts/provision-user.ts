import { provisionUser } from '@/lib/provision-user'

/**
 * Provisions a brand-new tenant for a just-signed-up Clerk user:
 *   - one workspace named after them ("Acme's Workspace")
 *   - one Member record carrying their Clerk id, name and email
 *   - NO demo workflows, tasks, customers, forms etc. — they start clean
 *
 * Call this from the Clerk webhook (user.created) or after sign-up.
 * Usage: npx tsx scripts/provision-user.ts <clerkUserId> <email> [fullName]
 */
async function main() {
  const [userId, email, fullNameArg] = process.argv.slice(2)
  if (!userId || !email) {
    console.error('Usage: npx tsx scripts/provision-user.ts <clerkUserId> <email> [fullName]')
    process.exit(1)
  }

  const result = await provisionUser({ clerkUserId: userId, email, fullName: fullNameArg })
  console.log(JSON.stringify(result))
}

main()
  .catch((e) => { console.error(e); process.exit(1) })

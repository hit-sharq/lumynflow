import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// Surface the generated client's model list at startup so a stale generation
// (missing a newly added model) fails loudly here instead of mysteriously at
// the call site.
if (process.env.NODE_ENV !== 'production' && !(prisma as any).planPrice) {
  console.warn(
    '[prisma] planPrice model missing from generated client — run `npx prisma generate`.',
  )
}

export default prisma

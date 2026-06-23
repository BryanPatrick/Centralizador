import process from 'node:process'
import { resolve } from 'node:path'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import prismaPackage from '@prisma/client/index'

const { PrismaClient } = prismaPackage

const globalForPrisma = globalThis as unknown as {
  prisma?: InstanceType<typeof PrismaClient>
}

function resolveSqliteUrl(url = 'file:./dev.db') {
  return url === 'file:./dev.db'
    ? resolve(process.cwd(), 'prisma', 'dev.db')
    : url
}

const adapter = new PrismaBetterSqlite3({
  url: resolveSqliteUrl(process.env.DATABASE_URL)
})

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  adapter
})

if (import.meta.dev) {
  globalForPrisma.prisma = prisma
}

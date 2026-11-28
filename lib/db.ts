import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "@/lib/generated/prisma/client";

// One client per process; dev hot-reload would otherwise open a new pool on every edit.
const globalForDb = globalThis as unknown as { db?: PrismaClient };

export const db =
    globalForDb.db ?? new PrismaClient({ adapter: new PrismaNeon({ connectionString: process.env.DATABASE_URL }) });

if (process.env.NODE_ENV !== "production") globalForDb.db = db;

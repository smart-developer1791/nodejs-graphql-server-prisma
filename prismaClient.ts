// ---------------------------
// Prisma Client Setup
// ---------------------------
// This file initializes Prisma Client with the Better SQLite3 adapter.
// Make sure to install dependencies:
//   npm install @prisma/client @prisma/adapter-better-sqlite3 dotenv
//
// Notes:
// - The adapter points to the DATABASE_URL from the environment (.env).
// - PrismaClient is configured to log queries, info, warnings, and errors.

import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

// Initialize the SQLite3 adapter for Prisma
const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? 'file:./dev.db', // fallback if DATABASE_URL is missing
});

// Create and export a Prisma Client instance with logging enabled
export const prisma = new PrismaClient({
  adapter,
  log: ['query', 'info', 'warn', 'error'],
});

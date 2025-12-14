// ---------------------------
// Prisma Configuration File
// ---------------------------
// This file is used by Prisma CLI and Prisma Client to locate your schema, migrations, 
// and database connection settings.
//
// Prerequisites:
//   npm install --save-dev prisma dotenv
//
// Notes:
// - `dotenv/config` loads environment variables from your .env file.
// - `defineConfig` allows type-safe configuration of Prisma for migrations, datasource, etc.
// - `env("DATABASE_URL")` reads the DATABASE_URL from your .env file.

import "dotenv/config";  // Load environment variables from .env
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  // Path to your Prisma schema file
  schema: "prisma/schema.prisma",

  // Migrations configuration
  migrations: {
    path: "prisma/migrations", // Folder where migration files are stored
  },

  // Database datasource configuration
  datasource: {
    url: env("DATABASE_URL"),  // Read database URL from environment variables
  },
});

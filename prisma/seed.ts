// ---------------------------
// Prisma Seed Script
// ---------------------------
// This script populates the database with initial data.
// Run it using: npm run seed
// ---------------------------

import { prisma } from '../prismaClient';

async function main() {
  // ---------------------------
  // 1️⃣ Seed Users
  // ---------------------------
  // Array of users we want to add
  const users = [
    { name: 'Alice', email: 'alice@example.com' },
    { name: 'Bob', email: 'bob@example.com' },
    { name: 'Carol', email: 'carol@example.com' },
  ];

  for (const u of users) {
    // `upsert` either creates a new user if they don't exist,
    // or does nothing if a user with the same email already exists
    await prisma.user.upsert({
      where: { email: u.email }, // unique field to search for existing user
      update: {},                // empty update (do not modify existing user)
      create: u,                 // create a new user if none found
    });
  }

  console.log('✅ Users seeded');

  // ---------------------------
  // 2️⃣ Seed Messages
  // ---------------------------
  // Find a specific user (Alice) to add a message
  const alice = await prisma.user.findUnique({ where: { email: 'alice@example.com' } });
  if (alice) {
    await prisma.message.create({
      data: {
        message: 'Hello from Alice!', // message content
        userId: alice.id,             // link to the user via foreign key
      },
    });
  }

  console.log('✅ Messages seeded');
}

// ---------------------------
// 3️⃣ Run and handle errors
// ---------------------------
main()
  .then(() => {
    console.log('🎉 Seed finished');
    process.exit(0); // Exit process successfully
  })
  .catch((e) => {
    console.error(e); // Log errors if something goes wrong
    process.exit(1);  // Exit process with failure
  });

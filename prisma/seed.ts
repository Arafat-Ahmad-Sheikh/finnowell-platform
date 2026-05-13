import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("Admin@123", 10);
  await prisma.user.upsert({
    where: { email: "admin@finnowell.com" },
    update: {},
    create: {
      email: "admin@finnowell.com",
      name: "Platform Admin",
      role: "ADMIN",
      password,
    },
  });
  console.log("Seeded admin@finnowell.com / Admin@123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

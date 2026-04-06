import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient({
  datasource: {
    url: process.env.DATABASE_URL,
  },
});

async function main() {
  const email = "admin@miit.vn";
  const password = "admin123";
  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.user.upsert({
    where: { email },
    update: { passwordHash: hashedPassword },
    create: {
      email,
      name: "Admin MiiT",
      passwordHash: hashedPassword,
      role: "admin",
    },
  });

  console.log(`--- Đã tạo tài khoản Admin ---`);
  console.log(`Email: ${email}`);
  console.log(`Password: ${password}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

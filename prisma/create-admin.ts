import "dotenv/config";
import pkg from "@prisma/client";
const { PrismaClient } = pkg;
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = "admin@miit.vn";
  const password = "admin123";
  const hashedPassword = await bcrypt.hash(password, 10);

  console.log('--- Đang tạo tài khoản Admin ---');

  const admin = await prisma.user.upsert({
    where: { email },
    update: { 
      passwordHash: hashedPassword,
      role: "admin" 
    },
    create: {
      email,
      name: "Admin MiiT",
      passwordHash: hashedPassword,
      role: "admin",
    },
  });

  console.log(`✅ Thành công!`);
  console.log(`Email: ${admin.email}`);
  console.log(`Password: ${password}`);
  console.log(`Role: ${admin.role}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

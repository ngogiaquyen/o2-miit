import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export default async function CreateAdminPage() {
  const email = "admin@miit.vn";
  const password = "admin123";
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await prisma.user.upsert({
      where: { email },
      update: { passwordHash: hashedPassword },
      create: {
        id: "admin-001",
        email,
        name: "Admin MiiT",
        passwordHash: hashedPassword,
        role: "admin",
      },
    });
    return (
      <div className="p-10 font-sans">
        <h1 className="text-2xl font-bold text-green-600 mb-4">--- Đã khởi tạo Admin thành công ---</h1>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Password:</strong> {password}</p>
        <p className="mt-4 text-sm text-slate-500">Bây giờ bạn có thể truy cập trang /login để đăng nhập.</p>
      </div>
    );
  } catch (e) {
    return (
      <div className="p-10 font-sans">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Lỗi khởi tạo:</h1>
        <pre className="bg-slate-100 p-4 rounded-lg overflow-auto">{String(e)}</pre>
      </div>
    );
  }
}

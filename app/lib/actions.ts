"use server";

import { signIn } from "@/auth";
import { AuthError } from "next-auth";

export async function authenticate(
  prevState: string | undefined,
  formData: FormData
) {
  try {
    await signIn("credentials", formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return "Tài khoản hoặc mật khẩu không chính xác.";
        default:
          return "Đã có lỗi xảy ra. Vui lòng thử lại.";
      }
    }
    throw error;
  }
}

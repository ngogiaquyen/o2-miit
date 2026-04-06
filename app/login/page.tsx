"use client";

import { useActionState } from "react";
import { authenticate } from "@/app/lib/actions";
import { LogIn } from "lucide-react";

export default function LoginPage() {
  const [errorMessage, dispatch, isPending] = useActionState(
    authenticate,
    undefined
  );

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 lg:p-12 border border-slate-100">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 text-white rounded-2xl mb-6 shadow-lg shadow-slate-900/20">
            <LogIn className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-2">Đăng nhập Admin</h1>
          <p className="text-slate-500 text-sm font-medium">Chào mừng bạn quay lại O2 MiiT Fashion</p>
        </div>

        <form action={dispatch} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1" htmlFor="email">Email</label>
            <input
              className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl text-slate-900 font-semibold focus:ring-2 focus:ring-slate-900 transition-all placeholder:text-slate-300"
              id="email"
              type="email"
              name="email"
              placeholder="admin@miit.vn"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1" htmlFor="password">Mật khẩu</label>
            <input
              className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl text-slate-900 font-semibold focus:ring-2 focus:ring-slate-900 transition-all placeholder:text-slate-300"
              id="password"
              type="password"
              name="password"
              placeholder="••••••••"
              required
              minLength={6}
            />
          </div>

          <button
            aria-disabled={isPending}
            className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-slate-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
            type="submit"
          >
            {isPending ? "Đang xử lý..." : "Đăng nhập ngay"}
          </button>

          {errorMessage && (
            <div className="bg-red-50 p-4 rounded-xl border border-red-100 animate-in fade-in slide-in-from-top-1">
              <p className="text-red-600 text-xs font-bold text-center uppercase tracking-tight">{errorMessage}</p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

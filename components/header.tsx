import Link from "next/link";
import { Baby, Search, ShoppingBag, User } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary/20">
      <div className="layout-container px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="text-slate-900 dark:text-slate-100">
              <Baby className="h-8 w-8" />
            </div>
            <h1 className="text-xl font-extrabold tracking-tight">
              MiiT <span className="text-slate-500 font-light">Fashion One</span>
            </h1>
          </Link>
          
          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-10">
            <Link className="text-sm font-semibold hover:text-slate-500 transition-colors" href="/">Trang chủ</Link>
            <Link className="text-sm font-semibold hover:text-slate-500 transition-colors" href="/products">Cửa hàng</Link>
            <Link className="text-sm font-semibold hover:text-slate-500 transition-colors" href="/about">Về chúng tôi</Link>
            <Link className="text-sm font-semibold hover:text-slate-500 transition-colors" href="#">Liên hệ</Link>
          </nav>

          {/* Search & Profile */}
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center bg-primary/30 rounded-full px-4 py-1.5 border border-primary/50">
              <Search className="text-slate-500 w-5 h-5" />
              <input 
                className="bg-transparent border-none focus:ring-0 text-sm placeholder:text-slate-500 w-32 lg:w-48 ml-2 outline-none" 
                placeholder="Tìm kiếm..." 
                type="text"
              />
            </div>
            <button className="flex items-center gap-1 relative">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-[10px] rounded-full w-4 h-4 flex items-center justify-center">2</span>
            </button>
            <div className="h-9 w-9 rounded-full bg-primary flex items-center justify-center border border-slate-200 cursor-pointer">
              <User className="text-slate-700 w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

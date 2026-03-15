import Link from "next/link";
import { 
  Shirt, 
  LayoutDashboard, 
  ShoppingBag, 
  Layers, 
  MessageSquare, 
  Settings,
  Search,
  Bell,
  HelpCircle
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-primary/30 flex flex-col bg-white dark:bg-background-dark/50 shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center overflow-hidden border border-primary/50">
            <Shirt className="text-slate-800 w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold leading-none">MiiT Admin</h1>
            <p className="text-xs text-slate-500 mt-1">Hệ thống quản trị</p>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-1 mt-4">
          <Link href="/admin" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-900 bg-primary transition-colors">
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-sm font-semibold">Bảng điều khiển</span>
          </Link>
          <Link href="/admin/products" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-primary/20 transition-colors">
            <ShoppingBag className="w-5 h-5" />
            <span className="text-sm font-medium">Sản phẩm</span>
          </Link>
          <Link href="/admin/collections" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-primary/20 transition-colors">
            <Layers className="w-5 h-5" />
            <span className="text-sm font-medium">Bộ sưu tập</span>
          </Link>
          <Link href="/admin/messages" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-primary/20 transition-colors">
            <MessageSquare className="w-5 h-5" />
            <span className="text-sm font-medium">Tin nhắn</span>
          </Link>
          <Link href="/admin/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-primary/20 transition-colors">
            <Settings className="w-5 h-5" />
            <span className="text-sm font-medium">Cài đặt</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-primary/20">
          <div className="flex items-center gap-3 p-2">
            <div 
              className="size-9 rounded-full bg-slate-200 bg-cover bg-center" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDot5wZBe0QpbBm6gEZJd0Rjg3CssP8Qw7ChcB_FKvi91DeG7OJosnqav_R0Uqy_G61y_zOaFkq7lMJo_hAcZJBBukv3jCmo5EbMNCbP7OU9d-htKqn2XCM4fT0Fy-OfbQi-fl_2ha-8bz4QP5-UwyQqH4wzkjDXIXTu9JPUM9Ht1T4zU8E9b8NP1Qf_K_7a6Me_Ghu7Z_WZHKEXE7LacwOQEdSneMmTKNbZy8_nQyqhH507uu3CZx7XgtfOt6g6Y-0nqAwJ8z-PDkQ')" }}
            ></div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate">Linh MiiT</p>
              <p className="text-xs text-slate-500 truncate">Quản lý cửa hàng</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Header */}
        <header className="h-16 shrink-0 border-b border-primary/30 bg-white/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-bold">Tổng quan hệ thống</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                className="bg-primary/20 border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-primary w-64 outline-none" 
                placeholder="Tìm kiếm dữ liệu..." 
                type="text"
              />
            </div>
            <button className="p-2 rounded-full hover:bg-primary/30 transition-colors relative">
              <Bell className="w-5 h-5 text-slate-600" />
              <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 rounded-full hover:bg-primary/30 transition-colors">
              <HelpCircle className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </header>

        {children}

      </main>
    </div>
  );
}
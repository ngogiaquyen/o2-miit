import Link from "next/link";
import { Baby, Camera, PlayCircle, ShoppingCart, Store, CreditCard, Wallet, Banknote, Users } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background pt-20 pb-10 border-t border-primary/20">
      <div className="layout-container px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Baby className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-extrabold tracking-tight">MiiT</h1>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Điểm đến hàng đầu Việt Nam về thời trang trẻ em cao cấp. Chất liệu chất lượng, thiết kế tối giản, phong cách vượt thời gian.
            </p>
            <div className="flex gap-4">
              <a className="h-10 w-10 bg-primary/20 flex items-center justify-center rounded-full text-slate-700 hover:bg-primary transition-colors" href="#">
                <Users className="w-5 h-5" />
              </a>
              <a className="h-10 w-10 bg-primary/20 flex items-center justify-center rounded-full text-slate-700 hover:bg-primary transition-colors" href="#">
                <Camera className="w-5 h-5" />
              </a>
              <a className="h-10 w-10 bg-primary/20 flex items-center justify-center rounded-full text-slate-700 hover:bg-primary transition-colors" href="#">
                <Users className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-bold text-lg mb-6">Cửa hàng</h5>
            <ul className="space-y-4">
              <li><Link className="text-slate-500 text-sm hover:text-slate-900 dark:hover:text-slate-100 transition-colors" href="/products">Hàng mới về</Link></li>
              <li><Link className="text-slate-500 text-sm hover:text-slate-900 dark:hover:text-slate-100 transition-colors" href="/products">Bán chạy nhất</Link></li>
              <li><Link className="text-slate-500 text-sm hover:text-slate-900 dark:hover:text-slate-100 transition-colors" href="/products">Phụ kiện</Link></li>
              <li><Link className="text-slate-500 text-sm hover:text-slate-900 dark:hover:text-slate-100 transition-colors" href="/products">Thẻ quà tặng</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h5 className="font-bold text-lg mb-6">Hỗ trợ</h5>
            <ul className="space-y-4">
              <li><Link className="text-slate-500 text-sm hover:text-slate-900 dark:hover:text-slate-100 transition-colors" href="#">Chính sách vận chuyển</Link></li>
              <li><Link className="text-slate-500 text-sm hover:text-slate-900 dark:hover:text-slate-100 transition-colors" href="#">Đổi trả hàng</Link></li>
              <li><Link className="text-slate-500 text-sm hover:text-slate-900 dark:hover:text-slate-100 transition-colors" href="#">Hướng dẫn chọn size</Link></li>
              <li><Link className="text-slate-500 text-sm hover:text-slate-900 dark:hover:text-slate-100 transition-colors" href="#">Chính sách bảo mật</Link></li>
            </ul>
          </div>

          {/* Marketplace */}
          <div>
            <h5 className="font-bold text-lg mb-6">Gian hàng</h5>
            <div className="flex flex-col gap-3">
              <a className="flex items-center gap-3 p-3 border border-slate-200 dark:border-slate-800 rounded-lg hover:border-primary transition-all" href="#">
                <ShoppingCart className="text-orange-500 w-5 h-5" />
                <span className="text-sm font-semibold">Shopee Official</span>
              </a>
              <a className="flex items-center gap-3 p-3 border border-slate-200 dark:border-slate-800 rounded-lg hover:border-primary transition-all" href="#">
                <Store className="text-blue-500 w-5 h-5" />
                <span className="text-sm font-semibold">Lazada Mall</span>
              </a>
              <a className="flex items-center gap-3 p-3 border border-slate-200 dark:border-slate-800 rounded-lg hover:border-primary transition-all" href="#">
                <PlayCircle className="text-black dark:text-white w-5 h-5" />
                <span className="text-sm font-semibold">TikTok Shop</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-xs">© 2024 MiiT - Fashion One. Đã đăng ký bản quyền.</p>
          <div className="flex gap-6">
            <span title="Payments" className="text-slate-300 dark:text-slate-600"><Banknote className="w-5 h-5" /></span>
            <span title="Credit Card" className="text-slate-300 dark:text-slate-600"><CreditCard className="w-5 h-5" /></span>
            <span title="Wallet" className="text-slate-300 dark:text-slate-600"><Wallet className="w-5 h-5" /></span>
          </div>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { Baby, Camera, PlayCircle, ShoppingCart, Store, CreditCard, Wallet, Banknote, Users } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background pt-10 pb-8 lg:pt-20 lg:pb-10 border-t border-primary/20">
      <div className="layout-container px-[14px] lg:px-[64px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-10 lg:mb-16">
          {/* Brand */}
          <div className="md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4 lg:mb-6">
              <h1 className="text-xl font-extrabold tracking-tight">O2 MiiT <span className="text-slate-500 font-light">Fashion One</span></h1>
            </div>
            <p className="text-slate-500 text-xs lg:text-sm leading-relaxed mb-6">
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
            <h5 className="font-bold text-base lg:text-lg mb-4 lg:mb-6">Cửa hàng</h5>
            <ul className="space-y-3 lg:space-y-4">
              <li><Link className="text-slate-500 text-xs lg:text-sm hover:text-slate-900 transition-colors" href="/products">Hàng mới về</Link></li>
              <li><Link className="text-slate-500 text-xs lg:text-sm hover:text-slate-900 transition-colors" href="/products">Bán chạy nhất</Link></li>
              <li><Link className="text-slate-500 text-xs lg:text-sm hover:text-slate-900 transition-colors" href="/products">Phụ kiện</Link></li>
              <li><Link className="text-slate-500 text-xs lg:text-sm hover:text-slate-900 transition-colors" href="/products">Thẻ quà tặng</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h5 className="font-bold text-base lg:text-lg mb-4 lg:mb-6">Hỗ trợ</h5>
            <ul className="space-y-3 lg:space-y-4">
              <li><Link className="text-slate-500 text-xs lg:text-sm hover:text-slate-900 transition-colors" href="#">Chính sách vận chuyển</Link></li>
              <li><Link className="text-slate-500 text-xs lg:text-sm hover:text-slate-900 transition-colors" href="#">Đổi trả hàng</Link></li>
              <li><Link className="text-slate-500 text-xs lg:text-sm hover:text-slate-900 transition-colors" href="#">Hướng dẫn chọn size</Link></li>
              <li><Link className="text-slate-500 text-xs lg:text-sm hover:text-slate-900 transition-colors" href="#">Chính sách bảo mật</Link></li>
            </ul>
          </div>

          {/* Marketplace */}
          <div>
            <h5 className="font-bold text-base lg:text-lg mb-4 lg:mb-6">Gian hàng</h5>
            <div className="flex flex-col gap-3">
              <a className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:border-primary transition-all" href="#">
                <ShoppingCart className="text-orange-500 w-4 h-4 lg:w-5 lg:h-5" />
                <span className="text-xs lg:text-sm font-semibold text-slate-800">Shopee Official</span>
              </a>
              <a className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:border-primary transition-all" href="#">
                <PlayCircle className="text-black w-4 h-4 lg:w-5 lg:h-5" />
                <span className="text-xs lg:text-sm font-semibold text-slate-800">TikTok Shop</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200  pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-xs">© 2024 MiiT - Fashion One</p>
          <div className="flex gap-6">
            <span title="Payments" className="text-slate-300 "><Banknote className="w-5 h-5" /></span>
            <span title="Credit Card" className="text-slate-300 "><CreditCard className="w-5 h-5" /></span>
            <span title="Wallet" className="text-slate-300 "><Wallet className="w-5 h-5" /></span>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { 
  MousePointerClick,
  PackageSearch,
  MessageCircleQuestion,
  Eye,
  ChevronDown
} from 'lucide-react';
import { prisma } from '@/lib/prisma';

export default async function AdminDashboardPage() {
  const [productCount, categoryCount] = await Promise.all([
    prisma.product.count(),
    prisma.category.count(),
  ]);

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      <section>
        <div className="mb-6">
          <h1 className="text-2xl font-black tracking-tight">Chào mừng quay trở lại, MiiT Admin</h1>
          <p className="text-slate-500">Dưới đây là hoạt động của cửa hàng bạn trong 24 giờ qua.</p>
        </div>
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-primary/40 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <MousePointerClick className="p-2 bg-primary/40 rounded-lg text-slate-800 w-10 h-10" />
              <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">+12.5%</span>
            </div>
            <p className="text-sm font-medium text-slate-500 mb-1">Tổng lượt click chuyển hướng</p>
            <h3 className="text-2xl font-black">24,512</h3>
            <p className="text-[10px] text-slate-400 mt-2">Shopee, Lazada & TikTok</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-primary/40 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <PackageSearch className="p-2 bg-primary/40 rounded-lg text-slate-800 w-10 h-10" />
              <span className="text-xs font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded">0%</span>
            </div>
            <p className="text-sm font-medium text-slate-500 mb-1">Số sản phẩm đang bán</p>
            <h3 className="text-2xl font-black">{productCount}</h3>
            <p className="text-[10px] text-slate-400 mt-2">Trong {categoryCount} danh mục</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-primary/40 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <Eye className="p-2 bg-primary/40 rounded-lg text-slate-800 w-10 h-10" />
              <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">+8.2%</span>
            </div>
            <p className="text-sm font-medium text-slate-500 mb-1">Lượt xem trang web</p>
            <h3 className="text-2xl font-black">8,902</h3>
            <p className="text-[10px] text-slate-400 mt-2">Lượt truy cập duy nhất</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-8">
        {/* Most Clicked Products */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-primary/40 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-primary/20 flex items-center justify-between">
              <h3 className="font-bold text-lg">Sản phẩm được click nhiều nhất</h3>
              <button className="text-xs font-bold text-slate-600 border border-primary px-3 py-1 rounded-lg hover:bg-primary transition-colors">
                Xem báo cáo chi tiết
              </button>
            </div>
            <div className="p-0 overflow-x-auto">
              <table className="w-full text-left min-w-[600px]">
                <thead>
                  <tr className="text-xs font-bold text-slate-400 uppercase tracking-wider bg-primary/10">
                    <th className="px-6 py-3">Sản phẩm</th>
                    <th className="px-6 py-3">Nền tảng chính</th>
                    <th className="px-6 py-3">Lượt Click</th>
                    <th className="px-6 py-3">Tỷ lệ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10">
                  <tr className="hover:bg-primary/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="size-10 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0 bg-cover bg-center" 
                          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBHtr-qwcL56aUlySHWz24hqnhJxzIqUF8o413_EwtLU7wpsOiXP94PMt5pdj6GplsZ8f9ibYtbSGv0zmxNLiRK2NFA1yywLrq3UgLJwEHMuuPRVskVzdjstLSxp515nCLua8I9BkxeJEfG95qdCx-rKgbjKsXvsLmaaiEXU2rQJDNZBidGkdUwFF4KQDy9s5D27zOKVOvwu17_bo6YpbDgocIGS4LFQNlZvdzkEKnxv56y_UVm2r2ANDCKhmoQSYOf7qWMDApRrY98')" }}
                        ></div>
                        <span className="text-sm font-semibold truncate">Áo thun MiiT Oversize Yellow</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-[#ee4d2d]/10 text-[#ee4d2d]">Shopee</span>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold">1,240</td>
                    <td className="px-6 py-4">
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-slate-800 h-full" style={{ width: '85%' }}></div>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-primary/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="size-10 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0 bg-cover bg-center" 
                          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDdq45Hjat5remHFfpiq4XLcxpZDdMlVzNQDzheyT986wfCJuBZ6PXE1XeqXeztrYnVhgGwaVIF4L5aA5kx3vTfe6Mt7EL2I_U7zYP9CzviVEYxkZyTcRdwVNwH9-JiWlMGPb7S9DDfmwXCgThC5fYJZFfmWNa59Ypfal6lu-qa0-yN_QFrJuyrDq4-GBcpaXJ99Pzw9Sqfyzh0xXl174UCD7NwBO6GiWWQtOVyZtmZTGDHFNWvLA-Ku9XArMfHFYHscznAWGeah3UU')" }}
                        ></div>
                        <span className="text-sm font-semibold truncate">Váy Linen MiiT Autumn</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-[#000]/10 text-[#000]">TikTok Shop</span>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold">982</td>
                    <td className="px-6 py-4">
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-slate-800 h-full" style={{ width: '65%' }}></div>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-primary/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="size-10 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0 bg-cover bg-center" 
                          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDSr-Z-PhkDua57MM7XhabG4R91GeSmh3oGW1IzKY2OgHLxx-HGQu28Uu0j_ajuBfYbKFlaiiPrMDnhhM9Odm3ntOXZv9gZv3ibplVqmDxFOZM4z3wJjx34HqL45UdrZGeJbrgk032bQ1UspIXAy9Str-zKTIPOk29OtwdSX0tsB39KBPLd25pRxsOt9H1Ppx5TWMWtRFJK_kueU5MylJ5g73UvwTbpL-0K8fgrWZJ1lCA2HCcOSnmifyw4Dt1C_XrCNSzeC-_Me8zK')" }}
                        ></div>
                        <span className="text-sm font-semibold truncate">Quần Short Jean Minimalist</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-[#000080]/10 text-[#000080]">Lazada</span>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold">756</td>
                    <td className="px-6 py-4">
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-slate-800 h-full" style={{ width: '45%' }}></div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-white rounded-xl border border-primary/40 shadow-sm p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div>
            <h3 className="text-lg font-bold">Xu hướng chuyển hướng theo kênh</h3>
            <p className="text-sm text-slate-500">Phân bổ lưu lượng truy cập từ website đến sàn TMĐT</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 border border-primary/30 rounded-lg text-sm font-medium cursor-pointer">
              <span>7 ngày qua</span>
              <ChevronDown className="w-4 h-4 text-slate-500" />
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="relative size-48 flex items-center justify-center shrink-0">
            <svg className="size-full -rotate-90" viewBox="0 0 36 36">
              <path className="stroke-slate-100 fill-none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" strokeWidth="4"></path>
              <path className="stroke-orange-500 fill-none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" strokeDasharray="60, 100" strokeWidth="4"></path>
              <path className="stroke-slate-900 fill-none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" strokeDasharray="25, 100" strokeDashoffset="-60" strokeWidth="4"></path>
              <path className="stroke-blue-800 fill-none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" strokeDasharray="15, 100" strokeDashoffset="-85" strokeWidth="4"></path>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-black">24.5k</span>
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Clicks</span>
            </div>
          </div>
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
            <div className="flex items-start gap-3">
              <div className="size-3 rounded-full bg-orange-500 mt-1 shrink-0"></div>
              <div>
                <p className="text-sm font-bold">Shopee</p>
                <p className="text-xl font-black">14,707</p>
                <p className="text-xs text-slate-500">60% Tổng lượt click</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="size-3 rounded-full bg-slate-900 mt-1 shrink-0"></div>
              <div>
                <p className="text-sm font-bold">TikTok Shop</p>
                <p className="text-xl font-black">6,128</p>
                <p className="text-xs text-slate-500">25% Tổng lượt click</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="size-3 rounded-full bg-blue-800 mt-1 shrink-0"></div>
              <div>
                <p className="text-sm font-bold">Lazada</p>
                <p className="text-xl font-black">3,677</p>
                <p className="text-xs text-slate-500">15% Tổng lượt click</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { 
  ArrowLeft,
  Upload,
  Save,
  X,
  Image as ImageIcon,
  Link as LinkIcon
} from 'lucide-react';
import Link from 'next/link';

export default function EditProductPage() {
  return (
    <div className="max-w-7xl mx-auto w-full space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <div className="flex items-center gap-4">
          <Link 
            href="/admin/products"
            className="p-2.5 rounded-lg bg-white dark:bg-slate-900 text-slate-500 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Chỉnh sửa sản phẩm</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Cập nhật thông tin chi tiết sản phẩm</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-xl font-bold transition-all hover:bg-slate-50 dark:hover:bg-slate-800">
            <X className="w-5 h-5" />
            <span>Hủy</span>
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 dark:bg-primary text-white dark:text-slate-900 rounded-xl font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-slate-200 dark:shadow-none">
            <Save className="w-5 h-5" />
            <span>Lưu thay đổi</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content Info - Col Span 2 */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 space-y-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">Thông tin cơ bản</h2>
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Tên sản phẩm *</label>
              <input 
                type="text" 
                defaultValue="Váy Linen Thêu Tay Bé Gái"
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary/50 outline-none text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Mã SKU</label>
                <input 
                  type="text" 
                  defaultValue="MIIT-L012"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary/50 outline-none text-slate-900 dark:text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Danh mục</label>
                <select className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary/50 outline-none text-slate-900 dark:text-white appearance-none cursor-pointer">
                  <option>Đồ Linen</option>
                  <option>Đồ Len (Knitwear)</option>
                  <option>Phụ kiện</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Mô tả sản phẩm</label>
              <textarea 
                rows={6}
                defaultValue="Váy bé gái với chất liệu Linen bột 100% tự nhiên, an toàn cho làn da nhạy cảm của bé. Đường thêu tỉ mỉ, phom dáng vintage thanh lịch."
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary/50 outline-none text-slate-900 dark:text-white resize-y"
              />
            </div>
          </div>

          {/* Pricing Info */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 space-y-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">Định giá & Tồn kho</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Giá gốc (VNĐ)</label>
                <input 
                  type="number" 
                  defaultValue="450000"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary/50 outline-none text-slate-900 dark:text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Giá khuyến mãi</label>
                <input 
                  type="number" 
                  placeholder="Để trống nếu không sale"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary/50 outline-none text-slate-900 dark:text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Tồn kho</label>
                <input 
                  type="number" 
                  defaultValue="24"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary/50 outline-none text-slate-900 dark:text-white font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info - Col Span 1 */}
        <div className="space-y-6">
          {/* Images */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">Hình ảnh</h2>
            
            <div className="aspect-square w-full bg-slate-100 dark:bg-slate-800 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center text-slate-500 hover:bg-slate-50 hover:dark:bg-slate-800/80 hover:border-primary transition-all cursor-pointer overflow-hidden relative group">
              {/* Simulated Current Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center z-0"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBWLt8hn-5zBHKcIlrF-VMHZagw0JeKPTlYzAGcZe07Fm3vTzbuVLjCXwLxr8NPXPKE2W-1oNENHtcHgTq1pddB-QDC9xiIBFpymhy-VsPq_9lJodhSh2-8u3gL7Gn44S4-6N6lDt_yfTd4uUuK30MTN1DHEMxtHio7B-I9hDccKgUvLXAAMsF4KSUA9aEprjMGbB2wZeZJWrFVmu_hkHRoEctwHk4BPCElT17Pe5tqmxqY2w8Y1I6Dpz-4tqsn7QaC1vlpwYAXTxf8')" }}
              />
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                <div className="bg-white text-slate-900 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  Thay đổi
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center cursor-pointer hover:border-primary">
                <ImageIcon className="w-5 h-5 text-slate-400" />
              </div>
            </div>
          </div>

          {/* Links & Connection */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 space-y-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">Kết nối nền tảng</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#ee4d2d] flex items-center justify-center text-white">
                    <span className="font-bold text-xs">S</span>
                  </div>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Shopee</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-green-500"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#0f146d] flex items-center justify-center text-white">
                    <span className="font-bold text-xs lg:text-[10px]">Laz</span>
                  </div>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Lazada</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-green-500"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-black flex items-center justify-center text-white">
                    <span className="font-bold text-xs">TT</span>
                  </div>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Tiktok Shop</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-green-500"></div>
                </label>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Link sản phẩm (Tùy chọn)</label>
              <div className="relative">
                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="https://"
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary/50 outline-none text-slate-900 dark:text-white"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

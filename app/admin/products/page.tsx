import Link from 'next/link';
import { 
  Plus,
  Search,
  ChevronDown,
  CheckCircle2,
  XCircle,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function ProductManagementPage() {
  return (
    <div className="max-w-7xl mx-auto w-full space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Quản lý sản phẩm</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Danh sách thời trang trẻ em cao cấp MiiT</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 dark:bg-primary text-white dark:text-slate-900 rounded-xl font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-slate-200 dark:shadow-none">
          <Plus className="w-5 h-5" />
          <span>Thêm sản phẩm mới</span>
        </button>
      </div>

      {/* Filters and Search */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 mb-6 flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[280px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/50 transition-all outline-none" 
            placeholder="Tìm theo tên sản phẩm, mã SKU..." 
            type="text"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <select className="appearance-none bg-slate-50 dark:bg-slate-800 border-none pl-4 pr-10 py-2 rounded-lg text-sm font-medium focus:ring-2 focus:ring-primary/50 cursor-pointer outline-none">
              <option>Tất cả danh mục</option>
              <option>Đồ Linen</option>
              <option>Đồ Len (Knitwear)</option>
              <option>Phụ kiện</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none w-4 h-4" />
          </div>
          <div className="relative">
            <select className="appearance-none bg-slate-50 dark:bg-slate-800 border-none pl-4 pr-10 py-2 rounded-lg text-sm font-medium focus:ring-2 focus:ring-primary/50 cursor-pointer outline-none">
              <option>Trạng thái link</option>
              <option>Đã kết nối</option>
              <option>Chưa kết nối</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Sản phẩm</th>
                <th className="px-6 py-4">Danh mục</th>
                <th className="px-6 py-4 text-right">Giá bán</th>
                <th className="px-6 py-4 text-center">Nền tảng</th>
                <th className="px-6 py-4 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {/* Row 1 */}
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div 
                      className="size-12 rounded-lg bg-slate-100 dark:bg-slate-800 flex-shrink-0 bg-cover bg-center border border-slate-100 dark:border-slate-700" 
                      style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBWLt8hn-5zBHKcIlrF-VMHZagw0JeKPTlYzAGcZe07Fm3vTzbuVLjCXwLxr8NPXPKE2W-1oNENHtcHgTq1pddB-QDC9xiIBFpymhy-VsPq_9lJodhSh2-8u3gL7Gn44S4-6N6lDt_yfTd4uUuK30MTN1DHEMxtHio7B-I9hDccKgUvLXAAMsF4KSUA9aEprjMGbB2wZeZJWrFVmu_hkHRoEctwHk4BPCElT17Pe5tqmxqY2w8Y1I6Dpz-4tqsn7QaC1vlpwYAXTxf8')" }}
                    ></div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">Váy Linen Thêu Tay Bé Gái</p>
                      <p className="text-xs text-slate-500 font-mono">SKU: MIIT-L012</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-100 dark:border-amber-800">Đồ Linen</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white">450.000đ</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-1.5">
                    <CheckCircle2 className="text-green-500 w-5 h-5" />
                    <CheckCircle2 className="text-green-500 w-5 h-5" />
                    <XCircle className="text-slate-200 dark:text-slate-700 w-5 h-5" />
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center items-center gap-2">
                    <Link href="/admin/products/1" className="block p-2 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-primary transition-all">
                      <Edit className="w-5 h-5" />
                    </Link>
                    <button className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
              {/* Row 2 */}
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div 
                      className="size-12 rounded-lg bg-slate-100 dark:bg-slate-800 flex-shrink-0 bg-cover bg-center border border-slate-100 dark:border-slate-700" 
                      style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBHB2msY0bV47rC7IragQKFtScIH3vkC91yFfQOIOE-lHEtF1C_CBVjPBHwlhRJoR11ogo2ii9-UdViamzQMDvVUOUUdsq0d9ivku0fn4c-a7hdAcQC8ssdk5EnLA6JjJMdJedwpkQ7oVIMqCcWGhzWG3nfVcCGq2TXsNmnp4VnnEfjTWn97p3wtqlY9BjEyWADn-6_OjCZmdYJ4j5pKPb9vsA8L6WV5eW1JoIUpzVu7OTebJ8KSM9JJwYGubLIJr-XxWPXNwPABON1')" }}
                    ></div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">Áo Len Cardigan Classic</p>
                      <p className="text-xs text-slate-500 font-mono">SKU: MIIT-K205</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border border-blue-100 dark:border-blue-800">Đồ Len (Knitwear)</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white">620.000đ</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-1.5">
                    <CheckCircle2 className="text-green-500 w-5 h-5" />
                    <XCircle className="text-slate-200 dark:text-slate-700 w-5 h-5" />
                    <XCircle className="text-slate-200 dark:text-slate-700 w-5 h-5" />
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center items-center gap-2">
                    <Link href="/admin/products/1" className="block p-2 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-primary transition-all">
                      <Edit className="w-5 h-5" />
                    </Link>
                    <button className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
              {/* Row 3 */}
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div 
                      className="size-12 rounded-lg bg-slate-100 dark:bg-slate-800 flex-shrink-0 bg-cover bg-center border border-slate-100 dark:border-slate-700" 
                      style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCtjELn7z7tlswZ0nxqmMUqOrsP4GV8FFNUADS5hCMqz_BWeP5rUj0pBir31m6FjQqYKkk5rDGyipyXTe5tZtVVkvkR3OgJXK6ms0SMC_LWZUr2XGJidmSvUsIpcU0G-PYBasrKnjsXcjOH7yWBdiVLgVRYP2K62zl467MhhfAxk3jFUd9ztHPqnWhICNhaqwVGKZWHo-eJ93N2hPS6X82g7GBukbIjNp-1PCJfMA3sFNOeiUTNH4pnh-8xaEu0ggNiY_AyWkqXsoSc')" }}
                    ></div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">Bộ Nơ Cài Tóc Handmade</p>
                      <p className="text-xs text-slate-500 font-mono">SKU: MIIT-A003</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800">Phụ kiện</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white">85.000đ</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-1.5">
                    <CheckCircle2 className="text-green-500 w-5 h-5" />
                    <CheckCircle2 className="text-green-500 w-5 h-5" />
                    <CheckCircle2 className="text-green-500 w-5 h-5" />
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center items-center gap-2">
                    <Link href="/admin/products/1" className="block p-2 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-primary transition-all">
                      <Edit className="w-5 h-5" />
                    </Link>
                    <button className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
              {/* Row 4 */}
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div 
                      className="size-12 rounded-lg bg-slate-100 dark:bg-slate-800 flex-shrink-0 bg-cover bg-center border border-slate-100 dark:border-slate-700" 
                      style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD5xDRQH1LhAFwyfveebTkVYuZYs_9-8pDF0kmaQEHOlb6i-MjlLlp_JxtV1GRw_kd_jCung_nn8s74pIZheB5bOocCQ8nnjixluYSIdO6hRsacCefxQSbb_zOiAv7uedGjM2caqlWDpexwRGm_hfibiRmkQ3UP0ZkUpIG8XMm6873VRXn80dxP_z7ryPQ6nx9NTLzz30z50Bkhm83W33VfeIeyZ4rhnTbxTlt5YhBY0VygjD_q-3TfWULx6FiAWzz6dB9VY_T6LRFM')" }}
                    ></div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">Quần Short Linen Xẻ Gấu</p>
                      <p className="text-xs text-slate-500 font-mono">SKU: MIIT-L088</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-100 dark:border-amber-800">Đồ Linen</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white">320.000đ</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-1.5">
                    <XCircle className="text-slate-200 dark:text-slate-700 w-5 h-5" />
                    <XCircle className="text-slate-200 dark:text-slate-700 w-5 h-5" />
                    <XCircle className="text-slate-200 dark:text-slate-700 w-5 h-5" />
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center items-center gap-2">
                    <Link href="/admin/products/1" className="block p-2 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-primary transition-all">
                      <Edit className="w-5 h-5" />
                    </Link>
                    <button className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Đang hiển thị 1 đến 4 trong số 128 sản phẩm
          </p>
          <div className="flex items-center gap-2">
            <button 
              className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-400 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-50 transition-colors" 
              disabled
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-8 h-8 rounded bg-primary text-slate-900 text-xs font-bold">1</button>
            <button className="w-8 h-8 rounded text-slate-600 dark:text-slate-400 text-xs font-semibold hover:bg-white dark:hover:bg-slate-800 transition-colors">2</button>
            <button className="w-8 h-8 rounded text-slate-600 dark:text-slate-400 text-xs font-semibold hover:bg-white dark:hover:bg-slate-800 transition-colors">3</button>
            <span className="text-slate-400">...</span>
            <button className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


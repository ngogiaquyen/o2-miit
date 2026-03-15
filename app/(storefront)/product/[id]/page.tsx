import { getProductById } from "@/lib/data";
import { ChevronRight, ShoppingCart, ShoppingBag, Shirt, Truck, RotateCcw, Heart } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ProductDetailPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params;
  const product = getProductById(resolvedParams.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="layout-container w-full px-6 py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm font-medium mb-8 text-slate-500 dark:text-slate-400">
        <Link className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors" href="/">Trang chủ</Link>
        <ChevronRight className="w-4 h-4" />
        <Link className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors" href="/products">{product.category}</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-900 dark:text-slate-100">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Product Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div 
            className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-xl shadow-sm border border-primary/10" 
            title={product.name}
            style={{ backgroundImage: `url("${product.images[0]}")` }}
          />
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, i) => (
              <div 
                key={i}
                className="aspect-[3/4] bg-center bg-no-repeat bg-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity border border-primary/10" 
                style={{ backgroundImage: `url("${img}")` }} 
              />
            ))}
            {/* Fill remaining slots if < 4 images to make layout consistent with original HTML */}
            {product.images.length < 4 && Array.from({ length: 4 - product.images.length }).map((_, i) => (
              <div 
                key={`placeholder-${i}`}
                className="aspect-[3/4] bg-center bg-no-repeat bg-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity border border-primary/10" 
                style={{ backgroundImage: `url("${product.images[0]}")` }} 
              />
            ))}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-primary/80 bg-slate-900 px-3 py-1 rounded-full inline-block">
              Mới nhất
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">{product.name}</h1>
            <p className="text-2xl font-semibold text-slate-700 dark:text-slate-300">{product.price}</p>
          </div>

          <div className="space-y-4 py-6 border-y border-primary/20">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-2">Chất liệu &amp; Đặc điểm</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {product.description}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-primary/20 p-4 rounded-xl border border-primary/30 text-center">
                <p className="text-xs text-slate-500 font-bold uppercase mb-1">Thành phần</p>
                <p className="text-lg font-bold">{product.materials[0] || "Vải cao cấp"}</p>
              </div>
              <div className="flex-1 bg-primary/20 p-4 rounded-xl border border-primary/30 text-center">
                <p className="text-xs text-slate-500 font-bold uppercase mb-1">Phân loại</p>
                <p className="text-lg font-bold">{product.category}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold uppercase tracking-wider">Hướng dẫn chọn size</h3>
              <button className="text-sm font-semibold underline text-primary-dark">Bảng quy đổi</button>
            </div>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size, index) => (
                <button key={size} className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center font-bold transition-colors ${index === 1 ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900' : 'border-primary/50 hover:bg-primary'}`}>
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-4">
            <h3 className="text-sm font-bold uppercase tracking-wider mb-2">Mua hàng trực tuyến</h3>
            {product.externalLinks?.shopee && (
              <a href={product.externalLinks.shopee} target="_blank" rel="noreferrer" className="flex items-center justify-between w-full bg-[#ee4d2d]/10 hover:bg-[#ee4d2d]/20 border border-[#ee4d2d]/30 text-[#ee4d2d] py-4 px-6 rounded-xl transition-all group">
                <div className="flex items-center gap-3">
                  <ShoppingCart className="w-6 h-6" />
                  <span className="font-bold text-lg">Mua ngay tại Shopee</span>
                </div>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            )}
            
            {product.externalLinks?.lazada && (
              <a href={product.externalLinks.lazada} target="_blank" rel="noreferrer" className="flex items-center justify-between w-full bg-[#101484]/10 hover:bg-[#101484]/20 border border-[#101484]/30 text-[#101484] py-4 px-6 rounded-xl transition-all group lg:dark:text-[#4250ff] lg:dark:border-[#4250ff]/30">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-6 h-6" />
                  <span className="font-bold text-lg">Mua ngay tại Lazada</span>
                </div>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            )}

            {product.externalLinks?.tiktok && (
              <a href={product.externalLinks.tiktok} target="_blank" rel="noreferrer" className="flex items-center justify-between w-full bg-slate-900 hover:bg-slate-800 text-white py-4 px-6 rounded-xl transition-all group dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200">
                <div className="flex items-center gap-3">
                  <Shirt className="w-6 h-6" />
                  <span className="font-bold text-lg">Mua ngay tại TikTok Shop</span>
                </div>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-current opacity-50" />
              </a>
            )}
          </div>

          <div className="mt-4 flex items-center gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5" />
              <span>Giao hàng 2-4 ngày</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-5 h-5" />
              <span>Đổi trả 7 ngày</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-24">
        <div className="flex justify-between items-end mb-8 border-b border-primary/20 pb-4">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">Sản phẩm tương tự</h2>
            <p className="text-slate-500 mt-1">Gợi ý những mẫu cùng phân loại {product.category}</p>
          </div>
          <Link href="/products" className="font-bold text-slate-900 dark:text-slate-100 border-b-2 border-slate-900 dark:border-slate-100 pb-1">
            Xem tất cả
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {/* Using placeholder images as exact mimic of original HTML */}
          <div className="group cursor-pointer">
            <div className="aspect-[3/4] overflow-hidden rounded-xl mb-3 bg-primary/10 relative">
              <div className="absolute inset-0 bg-center bg-no-repeat bg-cover transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuANwayEx2oREsbsiMg6hFnVpIYg50wa6bul4kURdZnTvMavTy5SPA9NqS9JOiy5xSkPIAE7WUhYJAAVKxEasjdMh_rLDca8sjmsRpeQXvC_ViXniAK3Jewki8vFh5OXTZXZ1PdrD_Ri1VGfcxho8j_FimURs0FkwX93NQPG_LC_Bjp3lCXAzDl3fxrcxCRiE7x6ialh32bU9g_vV8uREhOI6bmnALaj0DTxTj7__85kThQZH7JAMPRb-4iQSIlavXFxGLEq_Qm2xN7G")' }} />
              <button className="absolute bottom-4 right-4 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity text-slate-900">
                <Heart className="w-4 h-4" />
              </button>
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">Váy Linen cổ tim</h3>
            <p className="text-slate-500">580.000đ</p>
          </div>
          <div className="group cursor-pointer">
            <div className="aspect-[3/4] overflow-hidden rounded-xl mb-3 bg-primary/10 relative">
              <div className="absolute inset-0 bg-center bg-no-repeat bg-cover transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBa6YvoNlJKdN5f9ktcMeoK24rZZZXaMDnR8BdY_svPOKDtMorhmGth5voIrW5eRBLi7Kox_6ljeb_KuvJqZwOqKYsj6OISQRq_t9WKeXuwnOubK17uv861bQ005hbdkzMqpIFCtskDww6-Sr0diSbISIl957goP6QdAlWfOHBIwor_RUHwIhW26449CJN89yueNsznyhpYmzPQQZz2cQgegdo092cAMlXtxZkFsfhfRK2syHXd46X1B7DgFzeeEBKV0FilOeLHwR9U")' }} />
              <button className="absolute bottom-4 right-4 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity text-slate-900">
                <Heart className="w-4 h-4" />
              </button>
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">Đầm xòe Linen hoa nhí</h3>
            <p className="text-slate-500">620.000đ</p>
          </div>
          <div className="group cursor-pointer">
            <div className="aspect-[3/4] overflow-hidden rounded-xl mb-3 bg-primary/10 relative">
              <div className="absolute inset-0 bg-center bg-no-repeat bg-cover transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBqWrSb0PQVANllvTzwn-UCGT9zMe0qBy4KRmLkirNOduPA0ahZh_SOgy9A-LudOdrudSgRXWyirDljDX513e4BZFYv53BJO0fHMoIwUxxhop8-Bt9qf-ZrMgzwTrPy9v4fMljY9mHADO8tV2DbWluR9QFE682e41Yqyiqb50isLWp3GQDqZ9PAwSEBQ-f8-1IUBuQ33Gcf5kjvryXbO5jViFlvphOr1tjjgb4nywVbNfXprPVKUwaet0c8o1rz3bQ-_UtQhYDlXo-w")' }} />
              <button className="absolute bottom-4 right-4 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity text-slate-900">
                <Heart className="w-4 h-4" />
              </button>
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">Set Linen dạo phố</h3>
            <p className="text-slate-500">850.000đ</p>
          </div>
          <div className="group cursor-pointer">
            <div className="aspect-[3/4] overflow-hidden rounded-xl mb-3 bg-primary/10 relative">
              <div className="absolute inset-0 bg-center bg-no-repeat bg-cover transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBwW2cdlMt6LntVWDzmn2-D4jHAzD7Ds9RLEWWYGfgWuw-vY1dtGUg3vMNiKM7G-CMeg7HzSIQaPLhqA_q7nxO629-GfxX0DmUVSXC8DjLh2kmpz8llF6rps5h1zlJ5YcI6IXA_PyWT1SaHA3evyTNkBAZjcUmRGrGDehABrkM5pQjut_Ss3OuJZdqdcLh_nlgjtflP33mG2yUYt7FY5drPF0vbJExs5H5JPgs_PdUH6dGd2KoM9X_4PHh87BX8h5i--EiDzaoHeRVF")' }} />
              <button className="absolute bottom-4 right-4 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity text-slate-900">
                <Heart className="w-4 h-4" />
              </button>
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">Váy Linen sát nách</h3>
            <p className="text-slate-500">550.000đ</p>
          </div>
        </div>
      </section>
    </div>
  );
}

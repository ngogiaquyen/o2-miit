import { prisma } from "@/lib/prisma";
import { ChevronRight, ShoppingCart, ShoppingBag, Shirt, Truck, RotateCcw, Star } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ReactMarkdown from "react-markdown";

export default async function ProductDetailPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params;
  const productId = resolvedParams.id;

  const product = await prisma.product.findFirst({
    where: {
      OR: [
        { id: productId },
        { slug: productId }
      ],
      status: "active"
    },
    include: {
      category: true,
      images: { orderBy: { orderIndex: "asc" } },
      externalLinks: true,
    }
  });

  if (!product) {
    notFound();
  }

  // Lấy sản phẩm liên quan (cùng danh mục)
  const relatedProducts = await prisma.product.findMany({
    where: {
      categoryId: product.categoryId,
      id: { not: product.id },
      status: "active"
    },
    include: {
      category: true,
      images: { where: { isMain: true }, take: 1 }
    },
    take: 4
  });

  const formatPrice = (price: any) => {
    return new Intl.NumberFormat("vi-VN").format(Number(price)) + "đ";
  };

  const shopeeLink = product.externalLinks.find((l: any) => l.platform.toLowerCase() === "shopee")?.url;
  const lazadaLink = product.externalLinks.find((l: any) => l.platform.toLowerCase() === "lazada")?.url;
  const tiktokLink = product.externalLinks.find((l: any) => l.platform.toLowerCase() === "tiktok")?.url;

  return (
    <div className="layout-container w-full px-[14px] lg:px-[64px] py-6 lg:py-8">
      {/* Breadcrumbs */}
      <nav className="flex flex-wrap items-center gap-1 lg:gap-2 text-[10px] lg:text-xs font-black uppercase tracking-widest mb-6 lg:mb-10 text-slate-400">
        <Link className="hover:text-slate-900 transition-colors" href="/">Trang chủ</Link>
        <ChevronRight className="w-3 h-3 lg:w-4 lg:h-4" />
        <Link className="hover:text-slate-900 transition-colors whitespace-nowrap" href={`/products?category=${product.categoryId}`}>{product.category?.name}</Link>
        <ChevronRight className="w-3 h-3 lg:w-4 lg:h-4" />
        <span className="text-slate-900 truncate max-w-[150px] lg:max-w-none border-b border-slate-900">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 border-b border-slate-100 pb-12 lg:pb-24">
        {/* Left: Product Gallery */}
        <div className="col-span-1 lg:col-span-6 space-y-4 lg:space-y-6">
          <div 
            className="w-full aspect-[4/5] bg-slate-100 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white"
          >
            {product.images.length > 0 && (
              <img src={product.images.find((img: any) => img.isMain)?.url || product.images[0].url} alt={product.name} className="w-full h-full object-cover" />
            )}
          </div>
          <div className="grid grid-cols-4 gap-3 lg:gap-4">
            {product.images.map((img: any, i: number) => (
              <div 
                key={img.id}
                className="aspect-square bg-slate-50 rounded-2xl cursor-pointer hover:scale-105 active:scale-95 transition-all border-2 border-transparent hover:border-slate-900 overflow-hidden" 
              >
                <img src={img.url} alt={`${product.name} ${i}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="col-span-1 lg:col-span-6 flex flex-col gap-6 lg:gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              {product.isNew && (
                <span className="text-[10px] font-black uppercase tracking-[0.2em] bg-slate-900 text-white px-3 py-1 rounded-full">New</span>
              )}
              {product.isFeatured && (
                <span className="text-[10px] font-black uppercase tracking-[0.2em] bg-orange-500 text-white px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="size-3 fill-current" /> Featured
                </span>
              )}
            </div>
            <h1 className="text-3xl lg:text-5xl font-black tracking-tighter text-slate-900 uppercase leading-none">{product.name}</h1>
            <div className="flex items-center gap-4">
              <p className="text-2xl lg:text-4xl font-black text-slate-900">
                {product.salePrice ? formatPrice(product.salePrice) : formatPrice(product.basePrice)}
              </p>
              {product.salePrice && (
                <p className="text-lg lg:text-xl font-bold text-slate-300 line-through">
                  {formatPrice(product.basePrice)}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-4 border-b border-slate-100 pb-2">Mô tả sản phẩm</h3>
              <div className="prose prose-slate max-w-none prose-sm lg:prose-base font-medium text-slate-600 leading-relaxed custom-markdown">
                <ReactMarkdown>{product.description}</ReactMarkdown>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Mua trực tuyến tại</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {shopeeLink && (
                <a href={shopeeLink} target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 bg-[#ee4d2d] text-white rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-[#ee4d2d]/20 group">
                  <span className="font-black uppercase tracking-widest text-[10px]">Shopee</span>
                  <ShoppingCart className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </a>
              )}
              
              {lazadaLink && (
                <a href={lazadaLink} target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 bg-blue-800 text-white rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-blue-800/20 group">
                  <span className="font-black uppercase tracking-widest text-[10px]">Lazada</span>
                  <ShoppingBag className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </a>
              )}

              {tiktokLink && (
                <a href={tiktokLink} target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 bg-black text-white rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-black/20 group">
                  <span className="font-black uppercase tracking-widest text-[10px]">TikTok</span>
                  <Shirt className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </a>
              )}

              {!shopeeLink && !lazadaLink && !tiktokLink && (
                 <p className="text-xs italic text-slate-400 col-span-3">Sản phẩm này hiện tại chỉ xem mẫu tại cửa hàng.</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-6">
            <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl">
              <Truck className="w-6 h-6 text-slate-900" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-900">Giao hàng nhanh</p>
                <p className="text-xs text-slate-500 font-medium mt-1">2-4 ngày trên toàn quốc</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl">
              <RotateCcw className="w-6 h-6 text-slate-900" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-900">Hỗ trợ đổi trả</p>
                <p className="text-xs text-slate-500 font-medium mt-1">Trong vòng 7 ngày</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-24 lg:mt-32">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-primary tracking-[0.3em] font-black uppercase text-[10px] mb-2 block">Gợi ý thêm</span>
              <h2 className="text-3xl lg:text-5xl font-black tracking-tighter uppercase">Có thể bé sẽ thích</h2>
            </div>
            <Link href="/products" className="font-black text-[10px] uppercase tracking-[0.2rem] text-slate-900 hover:text-primary transition-colors border-b-2 border-slate-900 pb-1">
              Xem toàn bộ
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10">
            {relatedProducts.map((prod: any) => (
              <ProductCard 
                key={prod.id} 
                id={prod.id}
                slug={prod.slug}
                name={prod.name}
                basePrice={Number(prod.basePrice)}
                salePrice={prod.salePrice ? Number(prod.salePrice) : null}
                category={prod.category?.name || "O2 MiiT"}
                image={prod.images[0]?.url || ""}
                isNew={prod.isNew}
              />
            ))}
          </div>
        </section>
      )}
      
    </div>
  );
}


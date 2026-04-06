import { ChevronRight, ChevronDown, Filter, X, LayoutGrid, List } from "lucide-react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { prisma } from "@/lib/prisma";
import ProductsFilterMobile from "@/components/ProductsFilterMobile";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const categoryId = params.category;
  const sort = params.sort || "newest";

  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where: {
        status: "active",
        ...(categoryId ? { categoryId } : {}),
      },
      orderBy: {
        ...(sort === "price-asc" ? { basePrice: "asc" } : {}),
        ...(sort === "price-desc" ? { basePrice: "desc" } : {}),
        ...(sort === "newest" ? { createdAt: "desc" } : {}),
      },
      include: {
        category: true,
        images: {
          where: { isMain: true },
          take: 1,
        },
      },
    }),
    prisma.category.findMany({
      include: {
        _count: {
          select: { products: true }
        }
      }
    }),
  ]);

  return (
    <div className="layout-container w-full px-[14px] lg:px-[64px] py-6 lg:py-10">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-[10px] lg:text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 lg:mb-10">
        <Link className="hover:text-slate-900 transition-colors" href="/">Trang chủ</Link>
        <ChevronRight className="w-3 h-3 lg:w-4 lg:h-4" />
        <span className="text-slate-900 border-b border-slate-900">Cửa hàng</span>
      </nav>

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-2 lg:mb-12">
        <div className="max-w-2xl">
          <h1 className="text-3xl lg:text-5xl font-black text-slate-900 mb-3 lg:mb-4 tracking-tight uppercase">
            {categoryId ? categories.find((c: any) => c.id === categoryId)?.name : "Tất cả sản phẩm"}
          </h1>
          <p className="text-sm lg:text-base text-slate-500 leading-relaxed max-w-lg">
            Khám phá những thiết kế tinh tế, chất liệu an toàn và bền vững cho hành trình lớn khôn cùng bé yêu.
          </p>
        </div>
        <div className="flex items-center justify-between md:justify-end gap-4 border-t md:border-t-0 pt-4 md:pt-0">
          <span className="text-xs lg:text-sm font-bold text-slate-400 whitespace-nowrap">
            {products.length} Sản phẩm
          </span>
          <ProductsFilterMobile categories={categories} />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Sidebar Filters (Desktop) */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-28 space-y-8">
            <div className="border-b border-slate-100 pb-4 flex justify-between items-center">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-900">Danh mục</h3>
              {categoryId && <Link href="/products" className="text-[10px] font-bold text-slate-400 hover:text-slate-900 underline">Xóa lọc</Link>}
            </div>

            <div className="space-y-6">
              <div className="flex flex-col gap-3">
                {categories.map((cat: any) => (
                  <Link 
                    key={cat.id} 
                    href={`/products?category=${cat.id}`}
                    className={`flex items-center justify-between group py-1.5 transition-all ${categoryId === cat.id ? 'text-slate-900' : 'text-slate-500'}`}
                  >
                    <span className={`text-sm font-bold group-hover:text-slate-900 ${categoryId === cat.id ? 'translate-x-1' : ''} transition-transform`}>
                      {cat.name}
                    </span>
                    <span className="text-[10px] font-bold bg-slate-100 px-2 py-0.5 rounded-full text-slate-400">{cat._count.products}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <div className="flex-1">
          {/* Controls Bar */}
          <div className="flex justify-between items-center mb-6 py-3 border-b border-primary/10">
            <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
              <span className="hidden sm:block">Sắp xếp:</span>
              <select className="bg-transparent border-none text-slate-900 font-black focus:ring-0 p-0 text-xs cursor-pointer">
                <option value="newest">Mới nhất</option>
                <option value="price-asc">Giá: Thấp đến Cao</option>
                <option value="price-desc">Giá: Cao đến Thấp</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-1.5 rounded-md bg-slate-100 text-slate-900"><LayoutGrid size={18} /></button>
              <button className="p-1.5 rounded-md text-slate-400 hover:bg-slate-100 transition-colors"><List size={18} /></button>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-12 gap-x-6 lg:gap-x-10">
            {products.map((product: any) => (
              <ProductCard
                key={product.id}
                id={product.id}
                slug={product.slug}
                name={product.name}
                image={product.images[0]?.url || ""}
                category={product.category?.name || "O2 MiiT"}
                basePrice={Number(product.basePrice)}
                salePrice={product.salePrice ? Number(product.salePrice) : null}
                isNew={product.isNew}
              />
            ))}
          </div>

          {products.length === 0 && (
            <div className="py-24 text-center">
               <p className="text-slate-400 font-medium">Không tìm thấy sản phẩm nào trong danh mục này.</p>
               <Link href="/products" className="inline-block mt-4 text-sm font-black uppercase tracking-widest border-b-2 border-slate-900">Xem tất cả sản phẩm</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


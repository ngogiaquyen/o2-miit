import Link from "next/link";
import Image from "next/image";
import HeroSlider from "@/components/HeroSlider";
import ProductCard from "@/components/ProductCard";
import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const [categories, newArrivals] = await Promise.all([
    prisma.category.findMany({
      take: 8,
      include: {
        _count: {
          select: { products: true }
        }
      }
    }),
    prisma.product.findMany({
      take: 10,
      where: { status: "active" },
      orderBy: { createdAt: "desc" },
      include: {
        category: true,
        images: {
          where: { isMain: true },
          take: 1
        }
      }
    })
  ]);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full">
        <HeroSlider />
      </section>
      
      {/* Categories Section */}
      <section className="w-full max-w-[1920px] mx-auto px-[14px] lg:px-[64px] py-4 lg:py-8 overflow-hidden">
        <h3 className="text-sm font-black uppercase tracking-[0.2em] mb-6 text-slate-400">Khám Phá Theo Danh Mục</h3>
        <div className="flex overflow-x-auto gap-4 lg:gap-8 items-start [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {categories.map((cat: any) => (
            <Link key={cat.id} href={`/products?category=${cat.id}`} className="group flex flex-col items-center cursor-pointer gap-4 shrink-0 w-[120px] lg:w-[160px]">
              <div className="w-full aspect-square relative rounded-full overflow-hidden bg-slate-100 group-hover:shadow-2xl group-hover:shadow-primary/20 transition-all duration-500 border-2 border-transparent group-hover:border-primary/20">
                <Image 
                  src={cat.id === 'be-gai' ? "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=2070&auto=format&fit=crop" : 
                       cat.id === 'be-trai' ? "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?q=80&w=2070&auto=format&fit=crop" :
                       "https://images.unsplash.com/photo-1522338140262-f46f5913618a?q=80&w=2070&auto=format&fit=crop"} 
                  alt={cat.name} 
                  fill 
                  className="object-cover object-center group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
              <div className="text-center">
                <span className="text-xs lg:text-sm font-black uppercase tracking-widest text-slate-900 block mb-0.5">{cat.name}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase">{cat._count.products} Sản phẩm</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="layout-container px-[14px] lg:px-[64px] bg-[#f8fafc] py-12 lg:py-24">
        <div className="flex items-end justify-between mb-8 lg:mb-16">
          <div className="max-w-xl">
            <span className="text-primary tracking-[0.3em] font-black uppercase text-[10px] lg:text-xs mb-4 block">Lựa Chọn Tuyển Chọn</span>
            <h3 className="text-3xl lg:text-6xl font-black text-slate-900 tracking-tighter uppercase mb-4">Hàng Mới Về</h3>
            <p className="text-sm lg:text-base text-slate-500 font-medium">Những thiết kế mới nhất vừa được đưa lên kệ. Tinh tế, an toàn và bền vững cho bé yêu của bạn.</p>
          </div>
          <Link className="group flex items-center gap-3 text-xs lg:text-sm font-black uppercase tracking-widest text-slate-900 hover:text-primary transition-colors" href="/products">
            Toàn bộ sản phẩm
            <div className="w-8 h-[2px] bg-slate-900 group-hover:bg-primary transition-all"></div>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-12 gap-x-6 lg:gap-x-10">
          {newArrivals.map((product: any) => (
            <ProductCard 
              key={product.id}
              id={product.id}
              slug={product.slug}
              name={product.name} 
              image={product.images[0]?.url || "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?q=80&w=2070&auto=format&fit=crop"} 
              category={product.category?.name || "O2 MiiT"} 
              basePrice={Number(product.basePrice)}
              salePrice={product.salePrice ? Number(product.salePrice) : null}
              isNew={product.isNew}
            />
          ))}
        </div>
      </section>

      {/* Collections Section */}
      <section className="py-12 lg:py-24">
        <div className="layout-container px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 lg:mb-16">
            <h3 className="text-3xl lg:text-6xl font-black mb-4 text-slate-900 tracking-tighter uppercase">Bộ Sưu Tập</h3>
            <p className="text-sm lg:text-lg text-slate-500 max-w-2xl mx-auto font-medium">Khám phá các bộ sưu tập theo mùa được thiết kế nhằm mang lại cả phong cách và sự thoải mái.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
            {[
              {
                title: "Signature Series",
                description: "Chất liệu Linen cao cấp cho phong cách thanh lịch.",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA403nzOuwjRJZj3C0bf-8yzK3lddOCqN3F1y_D01aUw9KQZ1MX4SfTCcLcIt3Hr9wvJMlEe2RdwlQIwVC--LqYOTos_ydcJDGKVnyK4Y-zJz8nPa94r4_1YI32QAf9-r7BnouUTeYb4tR0loeUSYd-oU4EQdKdofUxwblXS5AbaKdKieF5LMaBpCJCzmxgZqTV6qkQZBdZdlUzbpVUg0DLMF0F2faNHNTpMH27XgqI_Mgwpnc_n1ilySgVXRUXkQ7hFUhQs5fwDuHq",
                href: "/products"
              },
              {
                title: "Summer Breeze",
                description: "Vải Cotton hữu cơ thoáng mát cho những ngày nắng.",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAs_0vNvDRtUPq-bs4zr1PS8XjhcyPBqRPxeC7fDSV_4SAk1iaJF6Rs36qRY9tKFu6rT3tPXEz1iwdJogR4Lg1odCwnbMDsRLlfRdB_tFbVK2qYIsO6gknmu0S6-JrFIZ9WeasF03gGpppqDRpHo14LwY9dl8fUeu-pHlY0TVGNbuHUjKjUCgyxzIgbFLZsW6gBXI0DxgLeSzVNLrZRQTV262tBKIXo4heIxQC7rYXaAW4k1S0j9UiXUvPEtID2OxmhQJrgi1nlcvNb",
                href: "/products"
              }
            ].map((collection, idx) => (
              <Link key={idx} href={collection.href} className="relative group h-[300px] lg:h-[500px] rounded-[2rem] overflow-hidden cursor-pointer block border-4 border-white shadow-2xl">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[2000ms] group-hover:scale-110"
                  title={collection.title}
                  style={{ backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.1), rgba(15, 23, 42, 0.7)), url("${collection.image}")` }}
                />
                <div className="absolute inset-0 p-8 lg:p-12 flex flex-col justify-end">
                  <h4 className="text-white text-2xl lg:text-4xl font-black mb-2 uppercase tracking-tighter">{collection.title}</h4>
                  <p className="text-sm lg:text-lg text-white/90 mb-6 font-medium lg:max-w-sm">{collection.description}</p>
                  <button className="bg-white text-slate-900 border-none px-8 py-3.5 rounded-full font-black uppercase tracking-widest text-[10px] lg:text-xs w-fit shadow-xl group-hover:bg-primary transition-all duration-300">Khám Phá Ngay</button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}



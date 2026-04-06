"use client";

import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import Image from "next/image";

export interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  image: string;
  category: string;
  basePrice: number | string | any;
  salePrice?: number | string | any | null;
  isNew?: boolean;
}

export default function ProductCard({ id, name, slug, image, category, basePrice, salePrice, isNew }: ProductCardProps) {
  const formatPrice = (price: any) => {
    return new Intl.NumberFormat("vi-VN").format(Number(price)) + "đ";
  };

  const currentPrice = salePrice ? formatPrice(salePrice) : formatPrice(basePrice);
  const oldPrice = salePrice ? formatPrice(basePrice) : null;

  return (
    <Link href={`/product/${slug || id}`} className="group cursor-pointer block border border-transparent hover:border-primary/10 p-2 -m-2 rounded-xl transition-all duration-300">
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-slate-100 mb-4 shadow-sm group-hover:shadow-xl transition-all duration-500">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isNew && (
            <span className="bg-slate-900 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest shadow-lg">New</span>
          )}
          {salePrice && (
            <span className="bg-orange-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest shadow-lg">Sale</span>
          )}
        </div>

        <button 
          onClick={(e) => { 
            e.preventDefault(); 
            e.stopPropagation(); 
          }}
          title="Thêm vào yêu thích"
          className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md p-2.5 rounded-full opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 text-slate-800 shadow-xl hover:bg-slate-900 hover:text-white"
        >
          <Heart className="w-4 h-4" />
        </button>
      </div>

      <div className="px-1">
        <p className="text-slate-400 text-[10px] uppercase font-black tracking-widest mb-1">{category}</p>
        <h3 className="font-extrabold text-sm mb-1.5 group-hover:text-primary transition-colors text-slate-900 line-clamp-1 font-display">{name}</h3>
        <div className="flex items-center gap-2">
          <p className="text-slate-900 font-black text-sm lg:text-base">{currentPrice}</p>
          {oldPrice && (
            <p className="text-slate-300 font-bold text-xs line-through">{oldPrice}</p>
          )}
        </div>
      </div>
    </Link>
  );
}

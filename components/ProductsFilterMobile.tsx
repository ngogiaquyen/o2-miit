"use client";

import { useState } from "react";
import { Filter, X, Check } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type Category = {
  id: string;
  name: string;
  _count: { products: number };
};

export default function ProductsFilterMobile({ categories }: { categories: Category[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const searchParams = useSearchParams();
  const currentCategoryId = searchParams.get("category");

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg active:scale-95 transition-all"
      >
        <Filter className="w-3.5 h-3.5" />
        Lọc
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setIsOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[2.5rem] p-8 h-[70vh] overflow-y-auto animate-in slide-in-from-bottom duration-500 shadow-2xl">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h3 className="text-xl font-black uppercase tracking-tight text-slate-900">Danh mục</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1 text-[8px]">Chọn nhóm sản phẩm</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-3 bg-slate-50 text-slate-400 rounded-full hover:bg-slate-100 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3">
              <Link
                href="/products"
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between p-5 rounded-2xl border-2 transition-all ${!currentCategoryId ? 'border-slate-900 bg-slate-900 text-white shadow-xl' : 'border-slate-100 bg-slate-50 text-slate-600'}`}
              >
                <span className="text-sm font-black uppercase tracking-widest">Tất cả sản phẩm</span>
                {!currentCategoryId && <Check className="w-4 h-4" />}
              </Link>
              
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.id}`}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between p-5 rounded-2xl border-2 transition-all ${currentCategoryId === cat.id ? 'border-slate-900 bg-slate-900 text-white shadow-xl' : 'border-slate-100 bg-slate-50 text-slate-600'}`}
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-black uppercase tracking-widest">{cat.name}</span>
                    <span className={`text-[9px] font-bold uppercase tracking-widest mt-1 ${currentCategoryId === cat.id ? 'text-white/60' : 'text-slate-400'}`}>
                      {cat._count.products} Sản phẩm
                    </span>
                  </div>
                  {currentCategoryId === cat.id && <Check className="w-4 h-4" />}
                </Link>
              ))}
            </div>

            <div className="mt-10">
               <button 
                onClick={() => setIsOpen(false)}
                className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] shadow-2xl shadow-slate-900/30"
               >
                 Áp dụng
               </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

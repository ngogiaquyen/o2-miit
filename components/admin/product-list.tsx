"use client";

import { useState } from "react";
import { Plus, Edit2, Trash2, Search, Package, Star, Eye } from "lucide-react";
import { deleteProduct } from "@/app/lib/actions/product-actions";
import ProductModal from "./product-modal";

type Product = {
  id: string;
  name: string;
  slug: string;
  basePrice: any; // Decimal type from Prisma
  salePrice?: any;
  status: string;
  isFeatured: boolean;
  category?: { name: string } | null;
  images: { url: string; isMain: boolean }[];
};

type ProductListProps = {
  initialProducts: any[];
  categories: any[];
};

export default function ProductList({ initialProducts, categories }: ProductListProps) {
  const [products, setProducts] = useState(initialProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any | undefined>(undefined);
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
      const result = await deleteProduct(id);
      if (result.success) {
        setProducts(products.filter((p) => p.id !== id));
      } else {
        alert(result.error);
      }
    }
  };

  const handleOpenAdd = () => {
    setSelectedProduct(undefined);
    setIsModalOpen(true);
  };

  const formatPrice = (price: any) => {
    return new Intl.NumberFormat("vi-VN").format(Number(price)) + "đ";
  };

  return (
    <>
      <div className="flex flex-col gap-6 w-full">
        <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Tìm sản phẩm..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-slate-900 transition-all outline-none"
            />
          </div>
          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-black uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <Plus className="w-4 h-4" />
            Sản phẩm mới
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden whitespace-nowrap overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 uppercase tracking-widest text-[10px] font-black text-slate-400">
                <th className="px-6 py-4">Sản phẩm</th>
                <th className="px-6 py-4">Danh mục</th>
                <th className="px-6 py-4">Giá gốc</th>
                <th className="px-6 py-4">Trạng thái</th>
                <th className="px-6 py-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="size-12 rounded-lg bg-slate-100 flex-shrink-0 bg-cover bg-center overflow-hidden border border-slate-200">
                           {p.images[0] && <img src={p.images[0].url} alt={p.name} className="w-full h-full object-cover" />}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
                            {p.name}
                            {p.isFeatured && <Star className="size-3 text-orange-400 fill-orange-400" />}
                          </p>
                          <p className="text-[10px] text-slate-400 font-medium">Slug: {p.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                        {p.category?.name || "N/A"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-black text-slate-900">
                      {formatPrice(p.basePrice)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`size-2 rounded-full ${p.status === 'active' ? 'bg-green-500' : 'bg-slate-300'}`}></span>
                        <span className="text-xs font-bold uppercase tracking-tight text-slate-500">{p.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 text-slate-400">
                        <button className="p-2 hover:text-slate-900 transition-colors"><Eye className="size-4" /></button>
                        <button onClick={() => { setSelectedProduct(p); setIsModalOpen(true); }} className="p-2 hover:text-blue-600 transition-colors"><Edit2 className="size-4" /></button>
                        <button onClick={() => handleDelete(p.id)} className="p-2 hover:text-red-600 transition-colors"><Trash2 className="size-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400 text-sm font-medium">
                    Không tìm thấy sản phẩm nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        categories={categories}
        product={selectedProduct}
      />
    </>
  );
}

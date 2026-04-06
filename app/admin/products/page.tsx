import { getProducts } from "@/app/lib/actions/product-actions";
import { getCategories } from "@/app/lib/actions/category-actions";
import ProductList from "@/components/admin/product-list";

export default async function AdminProductsPage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories()
  ]);

  const productsSerialized = products.map((p: any) => ({
    ...p,
    basePrice: Number(p.basePrice),
    salePrice: p.salePrice ? Number(p.salePrice) : null,
  }));

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      <div className="mb-6">
        <h1 className="text-2xl font-black tracking-tight uppercase">Quản lý sản phẩm</h1>
        <p className="text-slate-500 text-sm">Danh sách các mặt hàng thời trang hiện có của MiiT.</p>
      </div>

      <ProductList initialProducts={productsSerialized} categories={categories} />
    </div>
  );
}

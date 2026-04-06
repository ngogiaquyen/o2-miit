import { Layers, Plus } from "lucide-react";
import { getCategories } from "@/app/lib/actions/category-actions";
import CategoryList from "@/components/admin/category-list";

export default async function AdminCategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      <div className="mb-6">
        <h1 className="text-2xl font-black tracking-tight uppercase">Quản lý danh mục</h1>
        <p className="text-slate-500 text-sm">Tổ chức các nhóm sản phẩm cho cửa hàng.</p>
      </div>

      <CategoryList initialCategories={categories} />
    </div>
  );
}

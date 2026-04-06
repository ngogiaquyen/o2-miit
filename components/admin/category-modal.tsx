"use client";

import { X } from "lucide-react";
import { slugify } from "@/lib/utils";
import { useState, useEffect } from "react";
import { createCategory, updateCategory } from "@/app/lib/actions/category-actions";

type CategoryModalProps = {
  isOpen: boolean;
  onClose: () => void;
  category?: { id: string; name: string; slug: string; description?: string | null };
};

export default function CategoryModal({ isOpen, onClose, category }: CategoryModalProps) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState(category?.name || "");
  const [slug, setSlug] = useState(category?.slug || "");
  const [isSlugEdited, setIsSlugEdited] = useState(false);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newName = e.target.value;
    setName(newName);
    if (!isSlugEdited) {
      setSlug(slugify(newName));
    }
  };

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSlug(e.target.value);
    setIsSlugEdited(true);
  };

  if (!isOpen) return null;

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);

    const name = formData.get("name") as string;
    const slug = formData.get("slug") as string;
    const description = formData.get("description") as string;

    let result;
    if (category) {
      result = await updateCategory(category.id, { name, slug, description });
    } else {
      result = await createCategory({ name, slug, description });
    }

    setLoading(false);
    if (result.success) {
      onClose();
    } else {
      setError(result.error || "Đã có lỗi xảy ra");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-black uppercase tracking-tight">
            {category ? "Chỉnh sửa danh mục" : "Thêm danh mục mới"}
          </h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <form action={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Tên danh mục</label>
            <input
              name="name"
              value={name}
              onChange={handleNameChange}
              required
              placeholder="VD: Bé gái, Phụ kiện..."
              className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-semibold focus:ring-2 focus:ring-slate-900 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Slug (Đường dẫn)</label>
            <input
              name="slug"
              value={slug}
              onChange={handleSlugChange}
              required
              placeholder="VD: be-gai"
              className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-semibold focus:ring-2 focus:ring-slate-900 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Mô tả (Không bắt buộc)</label>
            <textarea
              name="description"
              defaultValue={category?.description || ""}
              rows={3}
              placeholder="Mô tả ngắn về danh mục này..."
              className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-semibold focus:ring-2 focus:ring-slate-900 transition-all resize-none"
            />
          </div>

          {error && <p className="text-red-500 text-xs font-bold text-center">{error}</p>}

          <div className="pt-2">
            <button
              disabled={loading}
              className="w-full py-4 bg-slate-900 text-white rounded-xl font-black uppercase tracking-widest text-xs shadow-lg shadow-slate-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {loading ? "Đang lưu..." : "Lưu thay đổi"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

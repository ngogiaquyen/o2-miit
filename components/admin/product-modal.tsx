"use client";

import { useState, useRef } from "react";
import { X, Plus, Trash2, Image as ImageIcon, Link as LinkIcon, Star, Check, UploadCloud } from "lucide-react";
import { createProduct, updateProduct } from "@/app/lib/actions/product-actions";
import { uploadImage } from "@/app/lib/cloudinary-actions";
import { slugify } from "@/lib/utils";
import MarkdownEditor from "./markdown-editor";

type ProductModalProps = {
  isOpen: boolean;
  onClose: () => void;
  categories: any[];
  product?: any;
};

export default function ProductModal({ isOpen, onClose, categories, product }: ProductModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Form States
  const [name, setName] = useState(product?.name || "");
  const [slug, setSlug] = useState(product?.slug || "");
  const [isSlugEdited, setIsSlugEdited] = useState(false);
  const [description, setDescription] = useState(product?.description || "");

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
  const [images, setImages] = useState<{ url: string; isMain: boolean; orderIndex: number }[]>(product?.images || []);
  const [externalLinks, setExternalLinks] = useState<{ platform: string; url: string }[]>(product?.externalLinks || []);
  const [isFeatured, setIsFeatured] = useState(product?.isFeatured || false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleAddImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setLoading(true);
    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append("file", file);
      const result = await uploadImage(formData);
      if (result.success && result.url) {
        setImages(prev => [
          ...prev, 
          { url: result.url!, isMain: prev.length === 0, orderIndex: prev.length }
        ]);
      }
    }
    setLoading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const setMainImage = (index: number) => {
    setImages(prev => prev.map((img, i) => ({ ...img, isMain: i === index })));
  };

  const addExternalLink = () => {
    setExternalLinks(prev => [...prev, { platform: "Shopee", url: "" }]);
  };

  const updateLink = (index: number, field: "platform" | "url", value: string) => {
    setExternalLinks(prev => {
      const newLinks = [...prev];
      newLinks[index] = { ...newLinks[index], [field]: value };
      return newLinks;
    });
  };

  const removeLink = (index: number) => {
    setExternalLinks(prev => prev.filter((_, i) => i !== index));
  };

  async function handleSubmit(formData: FormData) {
    if (images.length === 0) {
      setError("Vui lòng thêm ít nhất một hình ảnh.");
      return;
    }

    setLoading(true);
    setError(null);

    const data = {
      name: formData.get("name") as string,
      slug: formData.get("slug") as string,
      description,
      basePrice: Number(formData.get("basePrice")),
      salePrice: formData.get("salePrice") ? Number(formData.get("salePrice")) : undefined,
      categoryId: formData.get("categoryId") as string,
      status: formData.get("status") as string,
      isNew: formData.get("isNew") === "on",
      isFeatured: isFeatured,
      images,
      externalLinks,
    };

    let result;
    if (product) {
      result = await updateProduct(product.id, data);
    } else {
      result = await createProduct(data);
    }
    
    setLoading(false);

    if (result.success) {
      onClose();
    } else {
      setError(result.error || "Đã có lỗi xảy ra");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-5xl h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-slate-900 text-white rounded-lg"><Plus className="size-5" /></div>
             <h3 className="text-xl font-black uppercase tracking-tight">
               {product ? "Chỉnh sửa sản phẩm" : "Tạo sản phẩm mới"}
             </h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <form action={handleSubmit} className="flex-1 overflow-y-auto p-8 lg:p-12 space-y-12">
          <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Cột trái: Thông tin cơ bản */}
            <div className="space-y-6">
              <h4 className="text-xs font-black text-slate-300 uppercase tracking-widest border-b border-slate-100 pb-2">Thông tin cơ bản</h4>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Tên sản phẩm</label>
                <input name="name" value={name} onChange={handleNameChange} required className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl text-sm font-semibold focus:ring-2 focus:ring-slate-900 transition-all font-display" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Slug</label>
                  <input name="slug" value={slug} onChange={handleSlugChange} required className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl text-sm font-semibold focus:ring-2 focus:ring-slate-900 transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Danh mục</label>
                  <select name="categoryId" defaultValue={product?.categoryId} className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl text-sm font-semibold focus:ring-2 focus:ring-slate-900 transition-all appearance-none cursor-pointer">
                    {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Giá gốc (VNĐ)</label>
                  <input name="basePrice" type="number" defaultValue={product?.basePrice} required className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl text-sm font-semibold focus:ring-2 focus:ring-slate-900 transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Giá khuyến mãi (VNĐ)</label>
                  <input name="salePrice" type="number" defaultValue={product?.salePrice} className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl text-sm font-semibold focus:ring-2 focus:ring-slate-900 transition-all" />
                </div>
              </div>
            </div>

            {/* Cột phải: Thuộc tính & Trạng thái */}
            <div className="space-y-6">
               <h4 className="text-xs font-black text-slate-300 uppercase tracking-widest border-b border-slate-100 pb-2">Thuộc tính & Hiển thị</h4>
               <div className="grid grid-cols-2 gap-6 p-6 bg-slate-50 rounded-3xl">
                  <div className="flex items-center gap-3">
                    <input name="isFeatured" type="checkbox" checked={isFeatured} onChange={e => setIsFeatured(e.target.checked)} className="size-5 accent-slate-900 cursor-pointer" />
                    <label className="text-sm font-bold text-slate-600">Sản phẩm nổi bật</label>
                  </div>
                  <div className="flex items-center gap-3">
                    <input name="isNew" type="checkbox" defaultChecked={product?.isNew || true} className="size-5 accent-slate-900 cursor-pointer" />
                    <label className="text-sm font-bold text-slate-600">Hàng mới về</label>
                  </div>
               </div>
               <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Trạng thái kho</label>
                  <div className="flex gap-2">
                    {['active', 'out_of_stock', 'hidden'].map(status => (
                      <label key={status} className="flex-1">
                        <input type="radio" name="status" value={status} defaultChecked={(product?.status || 'active') === status} className="peer sr-only" />
                        <div className="text-[10px] font-black uppercase text-center py-3 bg-slate-50 rounded-xl cursor-pointer peer-checked:bg-slate-900 peer-checked:text-white transition-all">{status}</div>
                      </label>
                    ))}
                  </div>
               </div>
               
               {/* Sàn TMĐT */}
               <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Liên kết sàn TMĐT</label>
                    <button type="button" onClick={addExternalLink} className="text-[10px] font-black uppercase text-blue-600 hover:underline">Thêm link</button>
                  </div>
                  <div className="space-y-3">
                    {externalLinks.map((link, i) => (
                      <div key={i} className="flex gap-2 items-center">
                        <select value={link.platform} onChange={e => updateLink(i, 'platform', e.target.value)} className="bg-slate-50 border-none rounded-xl text-xs font-bold px-3 py-3 w-32">
                          <option>Shopee</option>
                          <option>Lazada</option>
                          <option>Tiktok</option>
                        </select>
                        <input value={link.url} onChange={e => updateLink(i, 'url', e.target.value)} placeholder="Dán URL sản phẩm vào đây..." className="flex-1 bg-slate-50 border-none rounded-xl text-xs font-medium px-4 py-3" />
                        <button type="button" onClick={() => removeLink(i)} className="p-2 text-red-300 hover:text-red-500 transition-colors"><Trash2 className="size-4" /></button>
                      </div>
                    ))}
                    {externalLinks.length === 0 && <p className="text-[10px] italic text-slate-300 text-center py-2">Chưa có liên kết TMĐT nào.</p>}
                  </div>
               </div>
            </div>
          </section>

          {/* Hình ảnh */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black text-slate-300 uppercase tracking-widest border-b border-slate-100 pb-2 flex-1">Hình ảnh sản phẩm</h4>
              <button type="button" onClick={() => fileInputRef.current?.click()} className="ml-4 flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-800 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">
                <UploadCloud className="size-4" /> Tải ảnh lên
              </button>
              <input type="file" multiple accept="image/*" className="hidden" ref={fileInputRef} onChange={handleAddImage} />
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
              {images.map((img, i) => (
                <div key={i} className={`relative aspect-square bg-slate-50 rounded-2xl overflow-hidden border-2 transition-all ${img.isMain ? 'border-slate-900 border-4' : 'border-transparent'}`}>
                  <img src={img.url} alt="product" className="w-full h-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 p-2 flex justify-between gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {/* Hover controls if needed */}
                  </div>
                  <div className="absolute top-2 right-2 flex gap-1">
                    <button type="button" onClick={() => setMainImage(i)} className={`p-1.5 rounded-lg shadow-sm ${img.isMain ? 'bg-slate-900 text-white' : 'bg-white text-slate-400'}`}>
                      <Star className="size-3 fill-current" />
                    </button>
                    <button type="button" onClick={() => removeImage(i)} className="p-1.5 bg-white text-red-500 rounded-lg shadow-sm hover:bg-red-50">
                      <Trash2 className="size-3" />
                    </button>
                  </div>
                  {img.isMain && <div className="absolute top-2 left-2 bg-slate-900 text-white text-[8px] font-black px-2 py-1 rounded-md uppercase tracking-widest">Main</div>}
                </div>
              ))}
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="aspect-square border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-2 text-slate-300 hover:text-slate-600 hover:border-slate-400 cursor-pointer transition-all"
              >
                <Plus className="size-6" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Thêm ảnh</span>
              </div>
            </div>
            {images.length === 0 && <p className="text-xs text-red-500 font-medium">Bắt buộc tải lên ít nhất 1 hình ảnh.</p>}
          </section>

          {/* Mô tả Markdown */}
          <section>
            <MarkdownEditor label="Mô tả sản phẩm" value={description} onChange={setDescription} />
          </section>

          {error && <p className="bg-red-50 text-red-600 text-xs font-black p-4 rounded-2xl text-center uppercase tracking-tight">{error}</p>}
          
          <div className="pt-8 shrink-0">
             <button
               disabled={loading}
               className="w-full py-5 bg-slate-900 text-white rounded-3xl font-black uppercase tracking-widest text-sm shadow-2xl shadow-slate-900/30 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50"
             >
               {loading ? "Đang xử lý dữ liệu..." : "Hoàn tất & Lưu sản phẩm"}
             </button>
          </div>
        </form>
      </div>
    </div>
  );
}

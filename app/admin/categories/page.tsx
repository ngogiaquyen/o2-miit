'use client';

import { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function CategoriesPage() {
  const [categories] = useState([
    { id: 1, name: 'Áo sơ mi', slug: 'ao-so-mi', description: 'Áo sơ mi nam, nữ và trẻ em', count: 45 },
    { id: 2, name: 'Áo phông', slug: 'ao-phong', description: 'Áo phông cotton chất lượng cao', count: 78 },
    { id: 3, name: 'Quần', slug: 'quan', description: 'Quần dài và quần short', count: 52 },
    { id: 4, name: 'Váy', slug: 'vay', description: 'Váy công sở và váy dạo phố', count: 34 },
    { id: 5, name: 'Phụ kiện', slug: 'phu-kien', description: 'Dây nịt, túi, mũ và các phụ kiện khác', count: 89 },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100">Danh mục sản phẩm</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2">Quản lý tất cả danh mục sản phẩm của cửa hàng</p>
          </div>
          <Link href="/admin/categories/new" className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors font-semibold">
            <Plus className="w-5 h-5" />
            Thêm danh mục mới
          </Link>
        </div>

        {/* Categories Table */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-100 dark:bg-slate-700 border-b border-slate-200 dark:border-slate-600">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-slate-100">Tên danh mục</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-slate-100">Slug</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-slate-100">Mô tả</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-slate-100">Sản phẩm</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-slate-100">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {categories.map((category) => (
                  <tr key={category.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">{category.name}</span>
                    </td>
                    <td className="px-6 py-4">
                      <code className="text-sm bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-slate-700 dark:text-slate-300">
                        {category.slug}
                      </code>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                      {category.description}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-semibold">
                        {category.count}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-3">
                        <Link href={`/admin/categories/${category.id}`} className="text-primary hover:text-primary/80 transition-colors">
                          <Edit2 className="w-5 h-5" />
                        </Link>
                        <button className="text-red-500 hover:text-red-700 transition-colors">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
            <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-2">Tổng danh mục</p>
            <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">{categories.length}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
            <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-2">Tổng sản phẩm</p>
            <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">{categories.reduce((sum, c) => sum + c.count, 0)}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
            <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-2">Danh mục còn trống</p>
            <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">0</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
            <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-2">Trạng thái</p>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">Hoạt động</p>
          </div>
        </div>
      </div>
    </div>
  );
}

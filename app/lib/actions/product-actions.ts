"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getProducts() {
  try {
    return await prisma.product.findMany({
      include: {
        category: true,
        images: { orderBy: { orderIndex: "asc" } },
        externalLinks: true,
      },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export type ProductFormData = {
  id?: string;
  name: string;
  slug: string;
  description: string;
  basePrice: number;
  salePrice?: number;
  categoryId: string;
  status: string;
  isNew: boolean;
  isFeatured: boolean;
  images: { url: string; isMain: boolean; orderIndex: number }[];
  externalLinks: { platform: string; url: string }[];
};

export async function createProduct(data: ProductFormData) {
  try {
    const product = await prisma.$transaction(async (tx: any) => {
      const p = await tx.product.create({
        data: {
          id: data.slug,
          name: data.name,
          slug: data.slug,
          description: data.description,
          basePrice: data.basePrice,
          salePrice: data.salePrice,
          categoryId: data.categoryId,
          status: data.status,
          isNew: data.isNew,
          isFeatured: data.isFeatured,
        },
      });

      if (data.images.length > 0) {
        await tx.productImage.createMany({
          data: data.images.map((img) => ({
            productId: p.id,
            ...img,
          })),
        });
      }

      if (data.externalLinks.length > 0) {
        await tx.productExternalLink.createMany({
          data: data.externalLinks.map((link) => ({
            productId: p.id,
            ...link,
          })),
        });
      }

      return p;
    });

    revalidatePath("/admin/products");
    revalidatePath("/products");
    return { success: true, product };
  } catch (error) {
    console.error("Error creating product:", error);
    return { success: false, error: "Lỗi khi tạo sản phẩm." };
  }
}

export async function updateProduct(id: string, data: ProductFormData) {
  try {
    const product = await prisma.$transaction(async (tx: any) => {
      const p = await tx.product.update({
        where: { id },
        data: {
          name: data.name,
          slug: data.slug,
          description: data.description,
          basePrice: data.basePrice,
          salePrice: data.salePrice,
          categoryId: data.categoryId,
          status: data.status,
          isNew: data.isNew,
          isFeatured: data.isFeatured,
        },
      });

      // Xóa và tạo mới ảnh & links (đơn giản nhất cho việc update batch)
      await tx.productImage.deleteMany({ where: { productId: id } });
      if (data.images.length > 0) {
        await tx.productImage.createMany({
          data: data.images.map((img) => ({
            productId: id,
            ...img,
          })),
        });
      }

      await tx.productExternalLink.deleteMany({ where: { productId: id } });
      if (data.externalLinks.length > 0) {
        await tx.productExternalLink.createMany({
          data: data.externalLinks.map((link) => ({
            productId: id,
            ...link,
          })),
        });
      }

      return p;
    });

    revalidatePath("/admin/products");
    revalidatePath(`/product/${data.slug}`);
    revalidatePath("/products");
    return { success: true, product };
  } catch (error) {
    console.error("Error updating product:", error);
    return { success: false, error: "Lỗi khi cập nhật sản phẩm." };
  }
}

export async function deleteProduct(id: string) {
  try {
    await prisma.product.delete({
      where: { id },
    });
    revalidatePath("/admin/products");
    revalidatePath("/products");
    return { success: true };
  } catch (error) {
    console.error("Error deleting product:", error);
    return { success: false, error: "Lỗi khi xóa sản phẩm." };
  }
}

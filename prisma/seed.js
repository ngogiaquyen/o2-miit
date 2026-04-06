import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const products = [
  {
    id: "prod-001",
    name: "Set Váy Bé Gái Dự Tiệc Beige",
    price: "249.000đ",
    category: "Bé gái",
    description: "Set váy mùa Thu - Đông thiết kế theo phong cách Hàn Quốc, màu be nhã nhặn, chất liệu cotton len mềm mại cho làn da bé. Thích hợp cho các buổi đi chơi, dự tiệc.",
    images: [
      "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=600&auto=format&fit=crop"
    ],
    materials: ["Cotton 100%", "Sợi xô mềm"],
    sizes: ["1Y", "2Y", "3Y", "4Y", "5Y"],
    externalLinks: {
      shopee: "https://shopee.vn/",
      lazada: "https://www.lazada.vn/",
      tiktok: "https://www.tiktok.com/"
    }
  },
  {
    id: "prod-002",
    name: "Bộ Nỉ Thu Đông Bé Trai Năng Động",
    price: "189.000đ",
    category: "Bé trai",
    description: "Bộ đồ nỉ dài tay ấm áp, co giãn thoải mái cho tính cách tinh nghịch của bé trai. Đường may kỹ lưỡng và họa tiết gấu dễ thương.",
    images: [
      "https://images.unsplash.com/photo-1611414164893-6e066a3ea6eb?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519238263530-99abca9665bc?q=80&w=600&auto=format&fit=crop"
    ],
    materials: ["Nỉ chân cua cao cấp"],
    sizes: ["2Y", "3Y", "4Y", "5Y", "6Y"],
    externalLinks: {
      shopee: "https://shopee.vn/",
      tiktok: "https://www.tiktok.com/"
    }
  },
  {
    id: "prod-003",
    name: "Váy Công Chúa Voan Xòe",
    price: "320.000đ",
    category: "Bé gái",
    description: "Váy voan lộng lẫy có đính nơ to bản, lót lụa mềm mại tránh ngứa ngáy cho bé. Phù hợp cho ngày Lễ, Tết.",
    images: [
      "https://images.unsplash.com/photo-1525866762311-66c3a2862dff?q=80&w=600&auto=format&fit=crop"
    ],
    materials: ["Voan", "Lụa mềm"],
    sizes: ["3Y", "4Y", "5Y", "6Y", "7Y"],
    externalLinks: {
      shopee: "https://shopee.vn/",
      lazada: "https://www.lazada.vn/"
    }
  },
  {
    id: "prod-004",
    name: "Áo Sơ Mi Linen Nam Tính",
    price: "155.000đ",
    category: "Bé trai",
    description: "Áo sơ mi chất liệu linen thoáng mát. Kiểu dáng cổ điển thanh lịch như 'tiểu thiếu gia'. Màu yến mạch trang nhã.",
    images: [
      "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?q=80&w=600&auto=format&fit=crop"
    ],
    materials: ["Linen (Lanh) tự nhiên"],
    sizes: ["1Y", "2Y", "3Y", "4Y", "5Y", "6Y"],
    externalLinks: {
      shopee: "https://shopee.vn/"
    }
  }
];

const prisma = new PrismaClient({
  datasource: {
    url: process.env.DATABASE_URL,
  },
});

async function main() {
  console.log('--- Bắt đầu Seeding (JS) ---');

  const categoryNames = Array.from(new Set(products.map(p => p.category)));
  
  for (const name of categoryNames) {
    const slug = name.toLowerCase().replace(/ /g, '-');
    await prisma.category.upsert({
      where: { slug },
      update: {},
      create: { id: slug, name, slug }
    });
    console.log(`Đã tạo danh mục: ${name}`);
  }

  for (const mock of products) {
    const numericPrice = Number(mock.price.replace(/[^0-9]/g, ''));
    const categorySlug = mock.category.toLowerCase().replace(/ /g, '-');
    
    const category = await prisma.category.findUnique({
      where: { slug: categorySlug }
    });

    const product = await prisma.product.upsert({
      where: { id: mock.id },
      update: {},
      create: {
        id: mock.id,
        name: mock.name,
        slug: mock.id,
        description: mock.description,
        basePrice: numericPrice,
        categoryId: category?.id,
        status: 'active',
        isNew: true,
      }
    });

    for (const [index, imageUrl] of mock.images.entries()) {
      await prisma.productImage.create({
        data: {
          productId: product.id,
          url: imageUrl,
          isMain: index === 0,
          orderIndex: index
        }
      });
    }

    if (mock.externalLinks) {
      for (const [platform, url] of Object.entries(mock.externalLinks)) {
        await prisma.productExternalLink.create({
          data: {
            productId: product.id,
            platform: platform.charAt(0).toUpperCase() + platform.slice(1),
            url: url
          }
        });
      }
    }

    console.log(`Đã lưu sản phẩm: ${mock.name}`);
  }

  console.log('--- Hoàn tất Seeding! ---');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

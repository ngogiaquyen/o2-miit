import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { products } from "../lib/data";

const prisma = new PrismaClient({
  datasource: {
    url: process.env.DATABASE_URL,
  },
});

async function main() {
  console.log('--- Bắt đầu Seeding ---')

  // 1. Tạo các Category duy nhất
  const categoryNames = Array.from(new Set(products.map(p => p.category)))
  
  for (const name of categoryNames) {
    const slug = name.toLowerCase().replace(/ /g, '-')
    await prisma.category.upsert({
      where: { slug },
      update: {},
      create: { id: slug, name, slug }
    })
    console.log(`Đã tạo danh mục: ${name}`)
  }

  // 2. Chuyển đổi và tạo Sản phẩm
  for (const mock of products) {
    // Parse price: "249.000đ" -> 249000
    const numericPrice = Number(mock.price.replace(/[^0-9]/g, ''))
    const categorySlug = mock.category.toLowerCase().replace(/ /g, '-')
    
    const category = await prisma.category.findUnique({
      where: { slug: categorySlug }
    })

    const product = await prisma.product.upsert({
      where: { slug: mock.id },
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
    })

    // 3. Thêm Hình ảnh
    for (const [index, imageUrl] of mock.images.entries()) {
      await prisma.productImage.create({
        data: {
          productId: product.id,
          url: imageUrl,
          isMain: index === 0,
          orderIndex: index
        }
      })
    }

    // 4. Thêm External Links
    if (mock.externalLinks) {
      for (const [platform, url] of Object.entries(mock.externalLinks)) {
        await prisma.productExternalLink.create({
          data: {
            productId: product.id,
            platform: platform.charAt(0).toUpperCase() + platform.slice(1),
            url: url as string
          }
        })
      }
    }

    console.log(`Đã lưu sản phẩm: ${mock.name}`)
  }

  console.log('--- Hoàn tất Seeding! ---')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

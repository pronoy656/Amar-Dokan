import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const db = new PrismaClient({ adapter });

async function main() {
  const passwordHash = await bcrypt.hash("demo1234", 10);

  const user = await db.user.upsert({
    where: { email: "demo@amardokan.app" },
    update: {},
    create: {
      name: "Demo Owner",
      email: "demo@amardokan.app",
      passwordHash,
      role: "OWNER",
    },
  });

  const shop = await db.shop.upsert({
    where: { ownerId: user.id },
    update: {},
    create: {
      name: "Demo General Store",
      phone: "01700000000",
      address: "Dhaka, Bangladesh",
      ownerId: user.id,
    },
  });

  const products = [
    { name: "Miniket Rice 5kg", sku: "RICE-5KG", purchasePrice: 320, sellingPrice: 360, stock: 42, unit: "bag" },
    { name: "Soybean Oil 2L", sku: "OIL-2L", purchasePrice: 340, sellingPrice: 385, stock: 18, unit: "bottle" },
    { name: "Sugar 1kg", sku: "SUG-1KG", purchasePrice: 125, sellingPrice: 140, stock: 65, unit: "kg" },
    { name: "Milk Powder 500g", sku: "MLK-500", purchasePrice: 380, sellingPrice: 430, stock: 4, unit: "pack" },
    { name: "Tea Leaf 200g", sku: "TEA-200", purchasePrice: 110, sellingPrice: 135, stock: 27, unit: "pack" },
    { name: "Soap Bar", sku: "SOP-001", purchasePrice: 42, sellingPrice: 55, stock: 120, unit: "pcs" },
  ];

  for (const p of products) {
    const existing = await db.product.findFirst({
      where: { shopId: shop.id, sku: p.sku },
    });
    if (!existing) {
      await db.product.create({ data: { ...p, shopId: shop.id } });
    }
  }

  const customers = [
    { name: "Rahim Uddin", phone: "01811111111", dueAmount: 850 },
    { name: "Karim Store", phone: "01922222222", dueAmount: 0 },
    { name: "Fatema Begum", phone: "01733333333", dueAmount: 320 },
  ];

  for (const c of customers) {
    const existing = await db.customer.findFirst({
      where: { shopId: shop.id, phone: c.phone },
    });
    if (!existing) {
      await db.customer.create({ data: { ...c, shopId: shop.id } });
    }
  }

  console.log("Seed complete: demo user demo@amardokan.app / demo1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });

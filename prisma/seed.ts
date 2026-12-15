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

  // 1. Primary Demo Shop (Demo General Store)
  const user = await db.user.upsert({
    where: { email: "demo@amardokan.app" },
    // Re-running seed must repair the demo login: update:{} left a
    // stale/null passwordHash in place, so seed could not fix a
    // broken demo account.
    update: { name: "Demo Owner", passwordHash, role: "OWNER" },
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
      address: "Mirpur 10, Dhaka, Bangladesh",
      ownerId: user.id,
    },
  });

  // Demo staff for the same shop, so the staff experience (counter
  // work only — no Owner Panel, billing, deletes or reminder SMS)
  // can be previewed without sending a real invite first.
  const staffPasswordHash = await bcrypt.hash("staff1234", 10);
  await db.user.upsert({
    where: { email: "staff@amardokan.app" },
    update: { name: "Demo Staff", passwordHash: staffPasswordHash, role: "STAFF", staffOfShopId: shop.id },
    create: {
      name: "Demo Staff",
      email: "staff@amardokan.app",
      passwordHash: staffPasswordHash,
      role: "STAFF",
      staffOfShopId: shop.id,
    },
  });

  // Platform admin demo account, for previewing /platform-admin via
  // the login page quick-access buttons. Access to that page still
  // requires PLATFORM_ADMIN_EMAILS in .env to include this email.
  // The admin gets its own shop because every dashboard page expects
  // the signed-in user to own (or staff) a shop.
  const adminPasswordHash = await bcrypt.hash("admin1234", 10);
  const adminUser = await db.user.upsert({
    where: { email: "admin@amardokan.app" },
    update: { name: "Platform Admin", passwordHash: adminPasswordHash, role: "OWNER" },
    create: {
      name: "Platform Admin",
      email: "admin@amardokan.app",
      passwordHash: adminPasswordHash,
      role: "OWNER",
    },
  });
  await db.shop.upsert({
    where: { ownerId: adminUser.id },
    update: {},
    create: {
      name: "Admin Test Store",
      phone: "01700000001",
      address: "Dhaka, Bangladesh",
      ownerId: adminUser.id,
    },
  });

  const productsData = [
    { name: "Miniket Rice 5kg", sku: "RICE-5KG", purchasePrice: 320, sellingPrice: 360, stock: 42, lowStockAlert: 5, unit: "bag" },
    { name: "Soybean Oil 2L", sku: "OIL-2L", purchasePrice: 340, sellingPrice: 385, stock: 18, lowStockAlert: 5, unit: "bottle" },
    { name: "Sugar 1kg", sku: "SUG-1KG", purchasePrice: 125, sellingPrice: 140, stock: 65, lowStockAlert: 10, unit: "kg" },
    { name: "Milk Powder 500g", sku: "MLK-500", purchasePrice: 380, sellingPrice: 430, stock: 4, lowStockAlert: 5, unit: "pack" },
    { name: "Tea Leaf 200g", sku: "TEA-200", purchasePrice: 110, sellingPrice: 135, stock: 27, lowStockAlert: 5, unit: "pack" },
    { name: "Soap Bar", sku: "SOP-001", purchasePrice: 42, sellingPrice: 55, stock: 120, lowStockAlert: 20, unit: "pcs" },
  ];

  const productBySku: Record<string, { id: string; sellingPrice: number }> = {};
  for (const p of productsData) {
    let existing = await db.product.findFirst({
      where: { shopId: shop.id, sku: p.sku },
    });
    if (!existing) {
      existing = await db.product.create({ data: { ...p, shopId: shop.id } });
    }
    productBySku[p.sku] = { id: existing.id, sellingPrice: Number(existing.sellingPrice) };
  }

  const customersData = [
    { name: "Rahim Uddin", phone: "01811111111", address: "Mirpur 11, Dhaka", dueAmount: 850 },
    { name: "Karim Store", phone: "01922222222", address: "Kazipara, Dhaka", dueAmount: 0 },
    { name: "Fatema Begum", phone: "01733333333", address: "Shewrapara, Dhaka", dueAmount: 320 },
  ];

  const customerByPhone: Record<string, string> = {};
  for (const c of customersData) {
    let existing = await db.customer.findFirst({
      where: { shopId: shop.id, phone: c.phone },
    });
    if (!existing) {
      existing = await db.customer.create({ data: { ...c, shopId: shop.id } });
    }
    customerByPhone[c.phone] = existing.id;
  }

  const demoInvoices = [
    {
      invoiceNo: "INV-1042",
      customerPhone: "01811111111",
      paidAmount: 525,
      status: "PARTIAL" as const,
      items: [
        { sku: "RICE-5KG", quantity: 2, price: 360 }, // 720
        { sku: "OIL-2L", quantity: 1, price: 385 },   // 385
        { sku: "TEA-200", quantity: 2, price: 135 },  // 270 -> total 1375, paid 525, due 850
      ],
    },
    {
      invoiceNo: "INV-1038",
      customerPhone: "01811111111",
      paidAmount: 250,
      status: "PAID" as const,
      items: [
        { sku: "SUG-1KG", quantity: 1, price: 140 },
        { sku: "SOP-001", quantity: 2, price: 55 }, // total 250, paid 250, due 0
      ],
    },
    {
      invoiceNo: "INV-1041",
      customerPhone: "01733333333",
      paidAmount: 1000,
      status: "PARTIAL" as const,
      items: [
        { sku: "MLK-500", quantity: 2, price: 430 }, // 860
        { sku: "OIL-2L", quantity: 1, price: 385 },  // 385
        { sku: "SOP-001", quantity: 1, price: 75 },  // 75 -> total 1320, paid 1000, due 320
      ],
    },
    {
      invoiceNo: "INV-1040",
      customerPhone: "01922222222",
      paidAmount: 1800,
      status: "PAID" as const,
      items: [
        { sku: "RICE-5KG", quantity: 5, price: 360 }, // 1800
      ],
    },
  ];

  for (const inv of demoInvoices) {
    const existing = await db.invoice.findUnique({
      where: { shopId_invoiceNo: { shopId: shop.id, invoiceNo: inv.invoiceNo } },
    });
    if (!existing) {
      const total = inv.items.reduce((sum, i) => sum + i.quantity * i.price, 0);
      await db.invoice.create({
        data: {
          shopId: shop.id,
          customerId: customerByPhone[inv.customerPhone],
          invoiceNo: inv.invoiceNo,
          total,
          paidAmount: inv.paidAmount,
          status: inv.status,
          items: {
            create: inv.items.map((i) => ({
              productId: productBySku[i.sku].id,
              quantity: i.quantity,
              price: i.price,
            })),
          },
        },
      });
    }
  }

  const existingSalesCount = await db.sale.count({ where: { shopId: shop.id } });
  if (existingSalesCount === 0) {
    await db.sale.create({
      data: {
        shopId: shop.id,
        total: 1245,
        items: {
          create: [
            { productId: productBySku["RICE-5KG"].id, quantity: 2, price: 360 },
            { productId: productBySku["OIL-2L"].id, quantity: 1, price: 385 },
            { productId: productBySku["SUG-1KG"].id, quantity: 1, price: 140 },
          ],
        },
      },
    });
    await db.sale.create({
      data: {
        shopId: shop.id,
        total: 700,
        items: {
          create: [{ productId: productBySku["SUG-1KG"].id, quantity: 5, price: 140 }],
        },
      },
    });
  }

  const existingExpenseCount = await db.expense.count({ where: { shopId: shop.id } });
  if (existingExpenseCount === 0) {
    await db.expense.createMany({
      data: [
        { shopId: shop.id, title: "Shop rent", amount: 12000, note: "December rent" },
        { shopId: shop.id, title: "Electricity bill", amount: 1450, note: "Monthly meter bill" },
        { shopId: shop.id, title: "Transport", amount: 350, note: "Van fare for stock delivery" },
      ],
    });
  }

  // 2. Second Shop (Bismillah Tea & Snacks) so customers can see multi-shop history in /portal
  const snackOwner = await db.user.upsert({
    where: { email: "bismillah@amardokan.app" },
    update: { name: "Hasan Ali", passwordHash, role: "OWNER" },
    create: {
      name: "Hasan Ali",
      email: "bismillah@amardokan.app",
      passwordHash,
      role: "OWNER",
    },
  });

  const snackShop = await db.shop.upsert({
    where: { ownerId: snackOwner.id },
    update: {},
    create: {
      name: "Bismillah Tea & Snacks",
      phone: "01755555555",
      address: "Section 11 Bazar, Mirpur, Dhaka",
      ownerId: snackOwner.id,
    },
  });

  const snackProducts = [
    { name: "Dudh Cha (Cup)", sku: "CHA-01", purchasePrice: 8, sellingPrice: 15, stock: 200, unit: "cup" },
    { name: "Singara & Samusa", sku: "SNK-01", purchasePrice: 6, sellingPrice: 10, stock: 120, unit: "pcs" },
    { name: "Dan Cake Pack", sku: "CAK-01", purchasePrice: 22, sellingPrice: 30, stock: 40, unit: "pack" },
  ];

  const snackProductBySku: Record<string, string> = {};
  for (const p of snackProducts) {
    let existing = await db.product.findFirst({ where: { shopId: snackShop.id, sku: p.sku } });
    if (!existing) {
      existing = await db.product.create({ data: { ...p, shopId: snackShop.id } });
    }
    snackProductBySku[p.sku] = existing.id;
  }

  let rahimAtSnack = await db.customer.findFirst({
    where: { shopId: snackShop.id, phone: "01811111111" },
  });
  if (!rahimAtSnack) {
    rahimAtSnack = await db.customer.create({
      data: {
        shopId: snackShop.id,
        name: "Rahim Uddin",
        phone: "01811111111",
        address: "Mirpur 11, Dhaka",
        dueAmount: 150,
      },
    });
  }

  const snackInv = await db.invoice.findUnique({
    where: { shopId_invoiceNo: { shopId: snackShop.id, invoiceNo: "BTS-204" } },
  });
  if (!snackInv) {
    await db.invoice.create({
      data: {
        shopId: snackShop.id,
        customerId: rahimAtSnack.id,
        invoiceNo: "BTS-204",
        total: 450,
        paidAmount: 300,
        status: "PARTIAL",
        items: {
          create: [
            { productId: snackProductBySku["CHA-01"], quantity: 10, price: 15 }, // 150
            { productId: snackProductBySku["SNK-01"], quantity: 15, price: 10 }, // 150
            { productId: snackProductBySku["CAK-01"], quantity: 5, price: 30 },  // 150 -> total 450, paid 300, due 150
          ],
        },
      },
    });
  }

  console.log(
    "Seed complete: demo@amardokan.app / demo1234 (owner), staff@amardokan.app / staff1234 (staff), admin@amardokan.app / admin1234 (platform admin; needs PLATFORM_ADMIN_EMAILS) (+ multi-shop customer ledger)"
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });

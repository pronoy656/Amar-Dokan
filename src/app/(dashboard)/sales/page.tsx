import { db } from "@/lib/db";
import { getCurrentShop } from "@/lib/shop";
import { Pos } from "@/components/sales/pos";

export default async function SalesPage() {
  const shop = await getCurrentShop();

  const [products, customers] = await Promise.all([
    db.product.findMany({
      where: { shopId: shop.id },
      orderBy: { name: "asc" },
    }),
    db.customer.findMany({
      where: { shopId: shop.id },
      orderBy: { name: "asc" },
      select: { id: true, name: true, phone: true },
    }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">New Sale</h1>
        <p className="text-sm text-muted-foreground">
          Tap products to add them to the bill, then complete the sale.
        </p>
      </div>

      <Pos
        products={products.map((product) => ({
          id: product.id,
          name: product.name,
          sku: product.sku,
          price: Number(product.sellingPrice),
          stock: product.stock,
          unit: product.unit,
        }))}
        customers={customers}
      />
    </div>
  );
}

import { db } from "@/lib/db";
import { getCurrentShop } from "@/lib/shop";
import { ProductFormDialog } from "@/components/products/product-form-dialog";
import { ProductsTable } from "@/components/products/products-table";

export default async function ProductsPage() {
  const shop = await getCurrentShop();

  const products = await db.product.findMany({
    where: { shopId: shop.id },
    orderBy: { createdAt: "desc" },
    // Bound the list: without a cap this grows with every product added.
    // Full pagination is the next step when the catalog passes 100 items.
    take: 100,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
          <p className="text-sm text-muted-foreground">
            Manage your product catalog and stock levels.
          </p>
        </div>
        <ProductFormDialog />
      </div>

      <ProductsTable
        products={products.map((product) => ({
          id: product.id,
          name: product.name,
          sku: product.sku,
          unit: product.unit,
          purchasePrice: Number(product.purchasePrice),
          sellingPrice: Number(product.sellingPrice),
          stock: product.stock,
          lowStockAlert: product.lowStockAlert,
        }))}
      />
    </div>
  );
}

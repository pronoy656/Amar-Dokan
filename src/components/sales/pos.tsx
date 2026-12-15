"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  CheckCircle2,
  ScanBarcode,
  PackageOpen,
  ShoppingBasket,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { EmptyState, SearchEmptyState } from "@/components/ui/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { completeSale } from "@/app/(dashboard)/sales/actions";
import { BarcodeScanner, type ScanOutcome } from "@/components/sales/barcode-scanner";
import { findProductBySku } from "@/lib/barcode";

export type PosProduct = {
  id: string;
  name: string;
  sku: string | null;
  price: number;
  stock: number;
  unit: string;
};

export type PosCustomer = {
  id: string;
  name: string;
  phone: string | null;
};

type CartItem = { id: string; name: string; price: number; quantity: number; stock: number };

export function Pos({
  products,
  customers,
}: {
  products: PosProduct[];
  customers: PosCustomer[];
}) {
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customerId, setCustomerId] = useState<string>("");
  const [paidInput, setPaidInput] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [lastInvoice, setLastInvoice] = useState<{
    invoiceNo: string;
    total: number;
    due: number;
  } | null>(null);
  const [pending, startTransition] = useTransition();
  const [scannerOpen, setScannerOpen] = useState(false);
  const [scanNotice, setScanNotice] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        const q = query.trim().toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          (p.sku?.toLowerCase().includes(q) ?? false)
        );
      }),
    [products, query]
  );

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const paid = paidInput === "" ? total : Math.max(0, Number(paidInput) || 0);
  const due = Math.max(0, total - paid);

  function addToCart(product: PosProduct) {
    if (product.stock === 0) return;
    setLastInvoice(null);
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) return prev;
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          stock: product.stock,
        },
      ];
    });
  }

  function handleScan(code: string): ScanOutcome {
    const product = findProductBySku(products, code);
    if (!product) {
      return {
        ok: false,
        message: `No product matches code "${code}". Keep scanning, or close and search by SKU.`,
      };
    }
    if (product.stock === 0) {
      return {
        ok: false,
        message: `"${product.name}" (code "${code}") is out of stock. Keep scanning, or close the scanner.`,
      };
    }
    const inCart = cart.find((item) => item.id === product.id);
    if (inCart && inCart.quantity >= product.stock) {
      return {
        ok: false,
        message: `All ${product.stock} ${product.unit} of "${product.name}" are already in the bill.`,
      };
    }
    addToCart(product);
    setScanNotice(`Added ${product.name} to the bill.`);
    return { ok: true };
  }

  function updateQuantity(id: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          const quantity = Math.min(item.stock, item.quantity + delta);
          return { ...item, quantity };
        })
        .filter((item) => item.quantity > 0)
    );
  }

  function handleComplete() {
    setError(null);
    startTransition(async () => {
      const result = await completeSale({
        items: cart.map((item) => ({ productId: item.id, quantity: item.quantity })),
        customerId: customerId || null,
        paidAmount: paid,
      });
      if ("error" in result) {
        setError(result.error);
        return;
      }
      setLastInvoice({
        invoiceNo: result.invoiceNo,
        total: result.total,
        due: result.due,
      });
      setCart([]);
      setCustomerId("");
      setPaidInput("");
      setScanNotice(null);
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search products or SKU..."
              className="pl-9"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" onClick={() => setScannerOpen(true)}>
            <ScanBarcode className="mr-2 h-4 w-4" /> Scan
          </Button>
        </div>
        {scanNotice && (
          <p
            className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400"
            aria-live="polite"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" /> {scanNotice}
          </p>
        )}
        {products.length === 0 ? (
          <EmptyState
            framed
            icon={PackageOpen}
            title="বিক্রির জন্য এখনো কোনো পণ্য নেই"
            description="আগে পণ্য যোগ করুন, তারপর এখানে এসে এক click-এ বিক্রি শুরু করুন।"
            action={
              <Button nativeButton={false} render={<Link href="/products" />}>
                <Plus className="mr-2 h-4 w-4" /> পণ্য যোগ করুন
              </Button>
            }
          />
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed">
            <SearchEmptyState
              query={query}
              noun="পণ্য"
              onClear={() => setQuery("")}
            />
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product) => (
              <button
                key={product.id}
                onClick={() => addToCart(product)}
                disabled={product.stock === 0}
                className="rounded-xl border p-4 text-left transition-colors hover:bg-muted/50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <p className="font-medium">{product.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  ৳{product.price} ·{" "}
                  {product.stock === 0
                    ? "Out of stock"
                    : `${product.stock} ${product.unit} in stock`}
                  {product.sku ? ` · SKU ${product.sku}` : ""}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" /> Bill
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {lastInvoice && (
            <div className="flex items-start gap-2 rounded-md bg-emerald-500/10 px-3 py-2 text-sm text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Sale complete — invoice {lastInvoice.invoiceNo}, total ৳
                {lastInvoice.total.toLocaleString()}
                {lastInvoice.due > 0
                  ? `, বাকি ৳${lastInvoice.due.toLocaleString()} added to the customer.`
                  : ", fully paid."}
              </span>
            </div>
          )}
          {error && (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          )}
          {cart.length === 0 ? (
            <EmptyState
              compact
              icon={ShoppingBasket}
              tone="amber"
              title="Bill এখনো খালি"
              description="বাম পাশ থেকে পণ্যে click করলেই bill-এ যোগ হবে।"
            />
          ) : (
            <>
              <div className="space-y-3">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">৳{item.price} each</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-6 text-center text-sm">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                      <span className="w-16 text-right text-sm font-medium">
                        ৳{(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t pt-3">
                <div className="space-y-2">
                  <Label htmlFor="pos-customer">Customer</Label>
                  <select
                    id="pos-customer"
                    value={customerId}
                    onChange={(e) => setCustomerId(e.target.value)}
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">Walk-in customer (cash)</option>
                    {customers.map((customer) => (
                      <option key={customer.id} value={customer.id}>
                        {customer.name}
                        {customer.phone ? ` · ${customer.phone}` : ""}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pos-paid">Paid amount (৳)</Label>
                  <Input
                    id="pos-paid"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder={String(total)}
                    value={paidInput}
                    onChange={(e) => setPaidInput(e.target.value)}
                  />
                  {due > 0 && (
                    <p className="text-sm text-muted-foreground">
                      বাকি থাকবে:{" "}
                      <span className="font-medium text-destructive">
                        ৳{due.toLocaleString()}
                      </span>
                      {!customerId && " — customer বেছে নিন"}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between border-t pt-3 text-base font-semibold">
                <span>Total</span>
                <span>৳{total.toLocaleString()}</span>
              </div>
              <div className="space-y-2">
                <Button
                  className="w-full"
                  onClick={handleComplete}
                  disabled={pending || (due > 0 && !customerId)}
                >
                  {pending ? "Completing..." : "Complete sale"}
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setCart([]);
                    setPaidInput("");
                    setError(null);
                    setScanNotice(null);
                  }}
                >
                  <Trash2 className="mr-2 h-4 w-4" /> Clear bill
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {scannerOpen && (
        <BarcodeScanner
          onDetect={handleScan}
          onClose={() => setScannerOpen(false)}
        />
      )}
    </div>
  );
}

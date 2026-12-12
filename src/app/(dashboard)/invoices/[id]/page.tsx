import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { db } from "@/lib/db";
import { getCurrentShop } from "@/lib/shop";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PrintButton } from "@/components/invoices/print-button";
import { ReturnItemForm } from "@/components/invoices/return-item-form";
import { remainingReturnable } from "@/lib/returns";

export default async function InvoiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const shop = await getCurrentShop();
  const { id } = await params;

  const invoice = await db.invoice.findFirst({
    where: { id, shopId: shop.id },
    include: {
      customer: true,
      items: { include: { product: { select: { name: true, unit: true } } } },
      returns: {
        include: { product: { select: { name: true, unit: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });
  if (!invoice) {
    notFound();
  }

  const total = Number(invoice.total);
  const paid = Number(invoice.paidAmount);
  const due = total - paid;

  // Already-returned quantity per product, to cap each Return action.
  const returnedByProduct = new Map<string, number>();
  for (const saleReturn of invoice.returns) {
    returnedByProduct.set(
      saleReturn.productId,
      (returnedByProduct.get(saleReturn.productId) ?? 0) + saleReturn.quantity
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between print:hidden">
        <Link
          href="/invoices"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to invoices
        </Link>
        <PrintButton />
      </div>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between">
          <div>
            <CardTitle className="text-2xl">{shop.name}</CardTitle>
            {shop.address && (
              <p className="mt-1 text-sm text-muted-foreground">{shop.address}</p>
            )}
            {shop.phone && (
              <p className="text-sm text-muted-foreground">{shop.phone}</p>
            )}
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold">{invoice.invoiceNo}</p>
            <p className="text-sm text-muted-foreground">
              {invoice.createdAt.toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
            <div className="mt-2">
              {invoice.status === "PAID" ? (
                <Badge>Paid</Badge>
              ) : invoice.status === "PARTIAL" ? (
                <Badge variant="secondary">Partial</Badge>
              ) : (
                <Badge variant="destructive">Due</Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <p className="text-sm font-medium">Billed to</p>
            <p className="text-sm text-muted-foreground">
              {invoice.customer?.name ?? "Walk-in customer"}
              {invoice.customer?.phone ? ` · ${invoice.customer.phone}` : ""}
            </p>
            {invoice.customer?.address && (
              <p className="text-sm text-muted-foreground">{invoice.customer.address}</p>
            )}
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right print:hidden">
                  <span className="sr-only">Return</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoice.items.map((item) => {
                const returned = returnedByProduct.get(item.productId) ?? 0;
                return (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">
                      {item.product.name}
                      {returned > 0 && (
                        <span className="block text-xs font-normal text-muted-foreground">
                          {returned} {item.product.unit} returned (ফেরত)
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {item.quantity} {item.product.unit}
                    </TableCell>
                    <TableCell className="text-right">
                      ৳{Number(item.price).toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      ৳{(Number(item.price) * item.quantity).toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right print:hidden">
                      <ReturnItemForm
                        invoiceId={invoice.id}
                        productId={item.productId}
                        productName={item.product.name}
                        unit={item.product.unit}
                        unitPrice={Number(item.price)}
                        remaining={remainingReturnable(item.quantity, returned)}
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          <div className="ml-auto w-full max-w-xs space-y-1.5 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total</span>
              <span className="font-medium">৳{total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Paid</span>
              <span className="font-medium">৳{paid.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-t pt-1.5 text-base font-semibold">
              <span>Due (বাকি)</span>
              <span>৳{due.toLocaleString()}</span>
            </div>
          </div>

          <p className="border-t pt-4 text-center text-sm text-muted-foreground">
            ধন্যবাদ! আবার আসবেন। · Thank you for your purchase.
          </p>
        </CardContent>
      </Card>

      {invoice.returns.length > 0 && (
        <Card className="print:hidden">
          <CardHeader>
            <CardTitle>Returns (ফেরত)</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead className="text-right">Qty</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Reason</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoice.returns.map((saleReturn) => (
                  <TableRow key={saleReturn.id}>
                    <TableCell className="text-muted-foreground">
                      {saleReturn.createdAt.toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </TableCell>
                    <TableCell className="font-medium">
                      {saleReturn.product.name}
                    </TableCell>
                    <TableCell className="text-right">
                      {saleReturn.quantity} {saleReturn.product.unit}
                    </TableCell>
                    <TableCell className="text-right">
                      ৳{Number(saleReturn.amount).toLocaleString()}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {saleReturn.reason ?? "—"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

import {
  addDhakaDays,
  dhakaDayStartFromParts,
  formatDhakaDateParam,
  startOfDhakaDay,
  startOfDhakaMonth,
} from "./dhaka-time";
import { lineTotalPaisa, toPaisa } from "./money";

/**
 * Pure shaping for the Reports page and the invoice CSV export:
 * date-range resolution, top-product ranking and CSV building.
 * No database access here, so all of it is unit-testable.
 *
 * All day boundaries are Asia/Dhaka days (src/lib/dhaka-time.ts),
 * never server-local days: the production server runs in UTC,
 * where local midnight is 06:00 in Bangladesh and the first six
 * hours of the shop's day would be reported on the wrong date.
 */

export type ReportPreset = "today" | "7d" | "month" | "custom";

export type ReportRange = {
  preset: ReportPreset;
  /** Inclusive start of the range (Dhaka midnight). */
  from: Date;
  /** Exclusive end of the range (Dhaka midnight after the last day). */
  toExclusive: Date;
  /** YYYY-MM-DD for the first day, for URLs and form inputs. */
  fromParam: string;
  /** YYYY-MM-DD for the last included day, for URLs and form inputs. */
  toParam: string;
};

/** YYYY-MM-DD of an instant in Dhaka time (URLs, forms, CSV dates). */
export function formatDateParam(date: Date): string {
  return formatDhakaDateParam(date);
}

/**
 * Strict YYYY-MM-DD parse into the Dhaka-midnight instant starting
 * that calendar day; rejects overflow dates like 2026-02-30.
 */
function parseDateParam(value: string | undefined): Date | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = dhakaDayStartFromParts(year, month, day);
  // Round-trip through the Dhaka calendar: an overflow date such as
  // Feb 30 rolls into March and no longer formats back to the input.
  if (formatDhakaDateParam(date) !== value) {
    return null;
  }
  return date;
}

function toRange(
  preset: ReportPreset,
  from: Date,
  toExclusive: Date
): ReportRange {
  return {
    preset,
    from,
    toExclusive,
    fromParam: formatDateParam(from),
    toParam: formatDateParam(addDhakaDays(toExclusive, -1)),
  };
}

/**
 * Resolves ?preset= / ?from=&to= search params into a concrete range.
 * A valid from/to pair always wins (that is what the custom picker and
 * the CSV export link send); a reversed pair is swapped rather than
 * rejected. Anything unusable falls back to the preset, then to
 * month-to-date.
 */
export function resolveReportRange(
  params: { preset?: string; from?: string; to?: string },
  now: Date = new Date()
): ReportRange {
  const customFrom = parseDateParam(params.from);
  const customTo = parseDateParam(params.to);
  if (customFrom && customTo) {
    const [first, last] =
      customFrom <= customTo ? [customFrom, customTo] : [customTo, customFrom];
    // The picked end day is included, so the exclusive bound is +1 day.
    return toRange("custom", first, addDhakaDays(last, 1));
  }

  const todayStart = startOfDhakaDay(now);
  const tomorrowStart = addDhakaDays(todayStart, 1);
  switch (params.preset) {
    case "today":
      return toRange("today", todayStart, tomorrowStart);
    case "7d":
      return toRange("7d", addDhakaDays(todayStart, -6), tomorrowStart);
    case "month":
    default:
      return toRange("month", startOfDhakaMonth(now), tomorrowStart);
  }
}

export type ProductSalesGroup = {
  productId: string;
  /** Unit price the items sold at (one group per product + price). */
  price: number | string | { toString(): string };
  quantity: number;
};

export type ProductSales = {
  productId: string;
  quantity: number;
  /** Exact revenue in integer paisa. */
  revenuePaisa: number;
};

/**
 * Folds per-(product, price) groups — the shape a Prisma groupBy can
 * return — into one row per product. Revenue uses paisa math so a
 * product sold at two prices still totals exactly.
 */
export function aggregateProductSales(
  groups: ProductSalesGroup[]
): ProductSales[] {
  const byProduct = new Map<string, ProductSales>();
  for (const group of groups) {
    const row = byProduct.get(group.productId) ?? {
      productId: group.productId,
      quantity: 0,
      revenuePaisa: 0,
    };
    row.quantity += group.quantity;
    row.revenuePaisa += lineTotalPaisa(group.price, group.quantity);
    byProduct.set(group.productId, row);
  }
  return [...byProduct.values()];
}

/** Top products by quantity or revenue; ties break by productId. */
export function rankProducts(
  products: ProductSales[],
  by: "quantity" | "revenuePaisa",
  limit = 5
): ProductSales[] {
  return [...products]
    .sort(
      (a, b) => b[by] - a[by] || a.productId.localeCompare(b.productId)
    )
    .slice(0, limit);
}

export type ProductReturnGroup = {
  productId: string;
  quantity: number;
  /** Returned amount (taka) for this product in the period. */
  amount: number | string | { toString(): string };
};

/**
 * Nets sale returns out of per-product sales for the same period,
 * so the top-products list never credits a product with units that
 * came back. A return whose original sale fell in an earlier period
 * can push a product below zero for this period; such rows are
 * clamped away (the refund still shows in the period's net sales
 * total, which is computed separately from the return amounts).
 */
export function applyProductReturns(
  products: ProductSales[],
  returns: ProductReturnGroup[]
): ProductSales[] {
  if (returns.length === 0) return products;
  const byProduct = new Map(
    products.map((product) => [product.productId, { ...product }])
  );
  for (const returned of returns) {
    const row = byProduct.get(returned.productId);
    if (!row) continue;
    row.quantity -= returned.quantity;
    row.revenuePaisa -= toPaisa(returned.amount);
  }
  return [...byProduct.values()].filter(
    (row) => row.quantity > 0 && row.revenuePaisa > 0
  );
}

/**
 * One CSV field: quoted when it contains a comma, quote or newline,
 * and guarded against spreadsheet formula injection (a customer named
 * "=2+5" must open as text, not as a formula).
 */
export function escapeCsvField(value: string): string {
  // Leading spaces/tabs are stripped by some spreadsheet apps before
  // they decide a cell is a formula, so " =2+5" must be guarded too;
  // "|" can also start a formula in older spreadsheet dialects.
  const guarded = /^[ \t]*[=+\-@|]/.test(value) || /^[\t\r]/.test(value)
    ? `'${value}`
    : value;
  return /[",\n\r]/.test(guarded)
    ? `"${guarded.replace(/"/g, '""')}"`
    : guarded;
}

export type InvoiceCsvRow = {
  invoiceNo: string;
  createdAt: Date;
  customerName: string | null;
  total: number | string | { toString(): string };
  paidAmount: number | string | { toString(): string };
  status: string;
};

function formatAmount(amount: InvoiceCsvRow["total"]): string {
  return Number(amount.toString()).toFixed(2);
}

/** Invoices as CSV text (header + one row per invoice, CRLF lines). */
export function buildInvoicesCsv(rows: InvoiceCsvRow[]): string {
  const lines = ["invoiceNo,date,customer,total,paid,status"];
  for (const row of rows) {
    lines.push(
      [
        escapeCsvField(row.invoiceNo),
        formatDateParam(row.createdAt),
        escapeCsvField(row.customerName ?? "Walk-in customer"),
        formatAmount(row.total),
        formatAmount(row.paidAmount),
        escapeCsvField(row.status),
      ].join(",")
    );
  }
  return lines.join("\r\n") + "\r\n";
}

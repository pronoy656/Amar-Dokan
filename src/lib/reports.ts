import { lineTotalPaisa } from "./money";

/**
 * Pure shaping for the Reports page and the invoice CSV export:
 * date-range resolution, top-product ranking and CSV building.
 * No database access here, so all of it is unit-testable.
 */

export type ReportPreset = "today" | "7d" | "month" | "custom";

export type ReportRange = {
  preset: ReportPreset;
  /** Inclusive start of the range (local midnight). */
  from: Date;
  /** Exclusive end of the range (local midnight after the last day). */
  toExclusive: Date;
  /** YYYY-MM-DD for the first day, for URLs and form inputs. */
  fromParam: string;
  /** YYYY-MM-DD for the last included day, for URLs and form inputs. */
  toParam: string;
};

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

/** Local YYYY-MM-DD (not UTC, so the day never shifts for BD time). */
export function formatDateParam(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Strict YYYY-MM-DD parse; rejects overflow dates like 2026-02-30. */
function parseDateParam(value: string | undefined): Date | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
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
    toParam: formatDateParam(addDays(toExclusive, -1)),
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
    return toRange("custom", first, addDays(last, 1));
  }

  const todayStart = startOfDay(now);
  const tomorrowStart = addDays(todayStart, 1);
  switch (params.preset) {
    case "today":
      return toRange("today", todayStart, tomorrowStart);
    case "7d":
      return toRange("7d", addDays(todayStart, -6), tomorrowStart);
    case "month":
    default:
      return toRange(
        "month",
        new Date(now.getFullYear(), now.getMonth(), 1),
        tomorrowStart
      );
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

/**
 * One CSV field: quoted when it contains a comma, quote or newline,
 * and guarded against spreadsheet formula injection (a customer named
 * "=2+5" must open as text, not as a formula).
 */
export function escapeCsvField(value: string): string {
  const guarded = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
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

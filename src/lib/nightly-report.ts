import { formatTaka } from "./reminders";

/**
 * Owner nightly report (Pro): one Bangla summary of the shop's day,
 * emailed to the owner every night by POST /api/cron/nightly-report
 * (and sent on WhatsApp too when that is configured). The Reports
 * page previews the exact same message.
 *
 * "Due collected today" needs an honest definition: cash collections
 * are not kept as separate dated records — recordInvoicePayment only
 * bumps Invoice.paidAmount — so, exactly like the Reports page, this
 * is the paid amount on invoices created today. The message wording
 * says so instead of claiming every taka collected today.
 */

/** At most this many low-stock items are named in the message. */
export const MAX_LOW_STOCK_ITEMS = 5;

export type LowStockItem = {
  name: string;
  stock: number;
  unit: string;
};

export type NightlyReport = {
  shopName: string;
  /** The day the report covers (any moment inside it, Dhaka time). */
  date: Date;
  /** Today's sales total (taka). */
  salesTotal: number | string | { toString(): string };
  /** Invoices created today. */
  invoiceCount: number;
  /**
   * Paid amount on invoices created today (taka) — see the module
   * note: there is no dated payment ledger for cash collections.
   */
  dueCollectedToday: number | string | { toString(): string };
  /** Total বাকি still outstanding across all customers (taka). */
  totalOutstandingDue: number | string | { toString(): string };
  /** Lowest-stock items first, at most MAX_LOW_STOCK_ITEMS. */
  lowStockItems: LowStockItem[];
};

/**
 * The low-stock shortlist: stock at or below each product's own
 * lowStockAlert, emptiest first (name breaks ties so the order is
 * stable), capped at `limit`.
 */
export function selectLowStockItems(
  products: Array<LowStockItem & { lowStockAlert: number }>,
  limit: number = MAX_LOW_STOCK_ITEMS
): LowStockItem[] {
  return products
    .filter((product) => product.stock <= product.lowStockAlert)
    .sort(
      (a, b) => a.stock - b.stock || a.name.localeCompare(b.name)
    )
    .slice(0, limit)
    .map(({ name, stock, unit }) => ({ name, stock, unit }));
}

/**
 * The exact Bangla message the owner receives. Pure: same report in,
 * same text out, so the Reports-page preview can never drift from
 * what the cron sends at night.
 */
export function formatNightlyReport(report: NightlyReport): string {
  const day = report.date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    // The shop's day is a Dhaka day wherever the server runs.
    timeZone: "Asia/Dhaka",
  });

  const lines = [
    `আসসালামু আলাইকুম! ${report.shopName}-এর আজকের report (${day})`,
    ``,
    `• আজকের মোট বিক্রি: ${formatTaka(report.salesTotal)}`,
    `• আজকের ইনভয়েস: ${report.invoiceCount}টি`,
    // Honest wording: paid on today's invoices, not a dated ledger
    // of every collection (see the module note).
    `• আজকের ইনভয়েসে পরিশোধিত (বাকি আদায়): ${formatTaka(report.dueCollectedToday)}`,
    `• মোট বাকি বকেয়া: ${formatTaka(report.totalOutstandingDue)}`,
    ``,
  ];

  if (report.lowStockItems.length === 0) {
    lines.push(`স্টক কম এমন পণ্য নেই।`);
  } else {
    lines.push(`স্টক কম — আবার অর্ডার দরকার হতে পারে:`);
    for (const item of report.lowStockItems) {
      lines.push(`- ${item.name}: মাত্র ${item.stock} ${item.unit} বাকি`);
    }
  }

  lines.push(``, `— Amar Dokan`);
  return lines.join("\n");
}

/**
 * Start (inclusive) and end (exclusive) of "today" in Asia/Dhaka as
 * real instants. Bangladesh stays on UTC+6 year-round (no DST), so
 * the Dhaka calendar day is a fixed offset from UTC — this keeps the
 * report on the shop's day even when the server runs in UTC.
 */
export function dhakaDayRange(now: Date = new Date()): {
  from: Date;
  toExclusive: Date;
} {
  const DHAKA_OFFSET_MS = 6 * 60 * 60 * 1000;
  const dhakaNow = new Date(now.getTime() + DHAKA_OFFSET_MS);
  const from = new Date(
    Date.UTC(
      dhakaNow.getUTCFullYear(),
      dhakaNow.getUTCMonth(),
      dhakaNow.getUTCDate()
    ) - DHAKA_OFFSET_MS
  );
  return { from, toExclusive: new Date(from.getTime() + 24 * 60 * 60 * 1000) };
}

/**
 * Gathers today's numbers for one shop. Every query is shop-scoped.
 * Throws when the shop does not exist — callers (the cron route)
 * catch per shop so one bad shop never stops the rest.
 */
export async function buildNightlyReport(
  shopId: string,
  now: Date = new Date()
): Promise<NightlyReport> {
  // Loaded lazily so importing the pure formatter above (unit tests,
  // the Reports preview) never pulls in the database client.
  const { db } = await import("./db");

  const { from, toExclusive } = dhakaDayRange(now);
  const createdAt = { gte: from, lt: toExclusive };

  const [shop, salesAgg, invoicesAgg, dueAgg, products] = await Promise.all([
    db.shop.findUnique({ where: { id: shopId }, select: { name: true } }),
    db.sale.aggregate({
      where: { shopId, createdAt },
      _sum: { total: true },
    }),
    db.invoice.aggregate({
      where: { shopId, createdAt },
      _sum: { paidAmount: true },
      _count: { _all: true },
    }),
    db.customer.aggregate({
      where: { shopId },
      _sum: { dueAmount: true },
    }),
    // Low stock compares two columns (stock <= lowStockAlert), which
    // a plain where cannot express — fetch the light columns and
    // filter in selectLowStockItems, like the dashboard does.
    db.product.findMany({
      where: { shopId },
      select: { name: true, stock: true, unit: true, lowStockAlert: true },
    }),
  ]);

  if (!shop) {
    throw new Error(`Shop not found: ${shopId}`);
  }

  return {
    shopName: shop.name,
    date: now,
    salesTotal: Number(salesAgg._sum.total ?? 0),
    invoiceCount: invoicesAgg._count._all,
    dueCollectedToday: Number(invoicesAgg._sum.paidAmount ?? 0),
    totalOutstandingDue: Number(dueAgg._sum.dueAmount ?? 0),
    lowStockItems: selectLowStockItems(products),
  };
}

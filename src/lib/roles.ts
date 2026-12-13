/**
 * Role permissions — pure logic, no DB or session access, so every
 * rule can be unit-tested (src/lib/roles.test.ts).
 *
 * OWNER runs the shop: admin console, billing, staff invites and
 * deletes are owner-only. STAFF run the day-to-day counter work
 * (POS, products, customers, invoices, expenses, reports) but cannot
 * open /admin or /billing and cannot delete products or customers.
 */

export type Role = "OWNER" | "STAFF";

export type Area =
  | "dashboard"
  | "sales"
  | "products"
  | "customers"
  | "invoices"
  | "expenses"
  | "reports"
  | "admin"
  | "billing";

const OWNER_ONLY_AREAS: ReadonlySet<Area> = new Set(["admin", "billing"]);

export function isOwner(role: Role): boolean {
  return role === "OWNER";
}

export function canAccess(role: Role, area: Area): boolean {
  if (isOwner(role)) return true;
  return !OWNER_ONLY_AREAS.has(area);
}

/** Deleting products/customers is owner-only; staff can still edit. */
export function canDelete(role: Role): boolean {
  return isOwner(role);
}

/**
 * Only the owner can send due-reminder SMS: each message spends the
 * owner's money, so staff must not be able to run up the SMS bill.
 */
export function canSendReminders(role: Role): boolean {
  return isOwner(role);
}

/**
 * Opening-due cap for staff-created customers, in taka. An opening
 * বাকি is money the shop claims a customer already owes, with no
 * invoice behind it — staff may record small ones, but anything
 * larger needs the owner, so a staff account cannot invent a big
 * receivable. The owner is unlimited.
 */
export const STAFF_OPENING_DUE_CAP_TAKA = 5_000;

export function canCreateCustomerWithOpeningDue(
  role: Role,
  openingDueTaka: number
): boolean {
  if (isOwner(role)) return true;
  return openingDueTaka <= STAFF_OPENING_DUE_CAP_TAKA;
}

/** Only the owner can invite staff into the shop. */
export function canInviteStaff(role: Role): boolean {
  return isOwner(role);
}

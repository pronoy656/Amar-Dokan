import { db } from "@/lib/db";
import { getCurrentShop } from "@/lib/shop";
import { CustomerFormDialog } from "@/components/customers/customer-form-dialog";
import { CustomersTable } from "@/components/customers/customers-table";
import {
  ReminderUpgradeNote,
  SendAllRemindersButton,
} from "@/components/customers/due-reminder-controls";
import { isProActive } from "@/lib/reminders";

export default async function CustomersPage() {
  const shop = await getCurrentShop();

  const [customers, dueAgg] = await Promise.all([
    db.customer.findMany({
      where: { shopId: shop.id },
      orderBy: { createdAt: "desc" },
      // Bound the list: without a cap this grows with every customer added.
      take: 100,
      include: {
        invoices: {
          orderBy: { createdAt: "desc" },
          take: 1,
          select: { createdAt: true },
        },
      },
    }),
    // Total due must cover ALL customers, not just the capped page.
    db.customer.aggregate({
      where: { shopId: shop.id },
      _sum: { dueAmount: true },
    }),
  ]);

  const totalDue = Number(dueAgg._sum.dueAmount ?? 0);
  // Due-recovery reminders are Pro-only; FREE shops see an upgrade
  // note instead of send buttons (the action re-checks server-side).
  const remindersEnabled = isProActive(shop);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Customers</h1>
          <p className="text-sm text-muted-foreground">
            Customer list with due (বাকি) tracking. Total outstanding:{" "}
            <span className="font-medium text-foreground">
              ৳{totalDue.toLocaleString()}
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-start gap-2">
          {remindersEnabled && totalDue > 0 && <SendAllRemindersButton />}
          <CustomerFormDialog />
        </div>
      </div>

      {!remindersEnabled && totalDue > 0 && <ReminderUpgradeNote />}

      <CustomersTable
        remindersEnabled={remindersEnabled}
        customers={customers.map((customer) => ({
          id: customer.id,
          name: customer.name,
          phone: customer.phone,
          address: customer.address,
          dueAmount: Number(customer.dueAmount),
          lastPurchase: customer.invoices[0]
            ? customer.invoices[0].createdAt.toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })
            : null,
        }))}
      />
    </div>
  );
}

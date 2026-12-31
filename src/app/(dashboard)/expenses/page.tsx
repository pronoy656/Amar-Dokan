import { connection } from "next/server";
import { Wallet, CalendarDays, CalendarRange } from "lucide-react";
import { db } from "@/lib/db";
import {
  addDhakaDays,
  formatDhakaDateParam,
  startOfDhakaDay,
  startOfDhakaMonth,
} from "@/lib/dhaka-time";
import { getCurrentShop } from "@/lib/shop";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExpenseFormDialog } from "@/components/expenses/expense-form-dialog";
import { ExpensesTable } from "@/components/expenses/expenses-table";

export default async function ExpensesPage() {
  await connection();
  const shop = await getCurrentShop();

  const now = new Date();
  // Dhaka calendar boundaries, not server-local ones.
  const startOfToday = startOfDhakaDay(now);
  const startOfWeek = addDhakaDays(startOfToday, -6);
  const startOfMonth = startOfDhakaMonth(now);

  const [expenses, todayAgg, weekAgg, monthAgg, allTimeAgg] = await Promise.all([
    db.expense.findMany({
      where: { shopId: shop.id },
      orderBy: { createdAt: "desc" },
      // Bound the list: without a cap this grows with every expense added.
      take: 100,
    }),
    db.expense.aggregate({
      where: { shopId: shop.id, createdAt: { gte: startOfToday } },
      _sum: { amount: true },
    }),
    db.expense.aggregate({
      where: { shopId: shop.id, createdAt: { gte: startOfWeek } },
      _sum: { amount: true },
    }),
    db.expense.aggregate({
      where: { shopId: shop.id, createdAt: { gte: startOfMonth } },
      _sum: { amount: true },
    }),
    // Total must cover ALL expenses, not just the capped page.
    db.expense.aggregate({
      where: { shopId: shop.id },
      _sum: { amount: true },
    }),
  ]);

  const total = Number(allTimeAgg._sum.amount ?? 0);

  const summaryCards = [
    { title: "Today", value: Number(todayAgg._sum.amount ?? 0), icon: Wallet },
    { title: "Last 7 days", value: Number(weekAgg._sum.amount ?? 0), icon: CalendarDays },
    { title: "This month", value: Number(monthAgg._sum.amount ?? 0), icon: CalendarRange },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Expenses</h1>
          <p className="text-sm text-muted-foreground">
            Track shop costs like rent, bills and transport. Total recorded:{" "}
            <span className="font-medium text-foreground">
              ৳{total.toLocaleString()}
            </span>
          </p>
        </div>
        <ExpenseFormDialog />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {card.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ৳{card.value.toLocaleString()}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <ExpensesTable
        expenses={expenses.map((expense) => ({
          id: expense.id,
          title: expense.title,
          amount: Number(expense.amount),
          note: expense.note,
          date: formatDhakaDateParam(expense.createdAt),
          displayDate: expense.createdAt.toLocaleDateString("en-GB", {
            timeZone: "Asia/Dhaka",
            day: "numeric",
            month: "short",
            year: "numeric",
          }),
        }))}
      />
    </div>
  );
}

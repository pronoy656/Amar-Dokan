import { Wallet, CalendarDays, CalendarRange } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ExpenseFormDialog } from "@/components/expenses/expense-form-dialog";

const expenses = [
  { id: "1", title: "Shop rent", amount: 12000, note: "December rent", date: "1 Dec 2026" },
  { id: "2", title: "Electricity bill", amount: 1450, note: "November bill", date: "30 Nov 2026" },
  { id: "3", title: "Transport", amount: 350, note: "Van fare for stock delivery", date: "29 Nov 2026" },
  { id: "4", title: "Packaging bags", amount: 620, note: "500 pcs poly bags", date: "28 Nov 2026" },
  { id: "5", title: "Tea & snacks", amount: 180, note: "For staff", date: "28 Nov 2026" },
  { id: "6", title: "Mobile recharge", amount: 200, note: "Shop SIM", date: "27 Nov 2026" },
];

const summaryCards = [
  { title: "Today", value: 12000, icon: Wallet },
  { title: "This week", value: 13800, icon: CalendarDays },
  { title: "This month", value: 14800, icon: CalendarRange },
];

export default function ExpensesPage() {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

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

      <div className="rounded-xl border bg-card shadow-xs">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Note</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {expenses.map((expense) => (
              <TableRow key={expense.id}>
                <TableCell className="font-medium">{expense.title}</TableCell>
                <TableCell className="text-muted-foreground">
                  {expense.note}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {expense.date}
                </TableCell>
                <TableCell className="text-right font-medium">
                  ৳{expense.amount.toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

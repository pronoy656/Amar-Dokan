import { Phone, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const customers = [
  { id: "1", name: "Rahim Uddin", phone: "01811111111", due: 850, lastPurchase: "1 Dec 2026" },
  { id: "2", name: "Karim Store", phone: "01922222222", due: 0, lastPurchase: "30 Nov 2026" },
  { id: "3", name: "Fatema Begum", phone: "01733333333", due: 320, lastPurchase: "1 Dec 2026" },
  { id: "4", name: "Abdul Malek", phone: "01644444444", due: 0, lastPurchase: "28 Nov 2026" },
];

export default function CustomersPage() {
  const totalDue = customers.reduce((sum, c) => sum + c.due, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Customers</h1>
          <p className="text-sm text-muted-foreground">
            Customer list with due (বাকি) tracking. Total outstanding:{" "}
            <span className="font-medium text-foreground">৳{totalDue.toLocaleString()}</span>
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add customer
        </Button>
      </div>

      <div className="rounded-xl border bg-card shadow-xs">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Last purchase</TableHead>
              <TableHead className="text-right">Due amount</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell className="font-medium">{customer.name}</TableCell>
                <TableCell>
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <Phone className="h-3.5 w-3.5" />
                    {customer.phone}
                  </span>
                </TableCell>
                <TableCell className="text-muted-foreground">{customer.lastPurchase}</TableCell>
                <TableCell className="text-right font-medium">
                  ৳{customer.due.toLocaleString()}
                </TableCell>
                <TableCell>
                  {customer.due > 0 ? (
                    <Badge variant="destructive">Due</Badge>
                  ) : (
                    <Badge variant="secondary">Cleared</Badge>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

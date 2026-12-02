import { Download, Plus } from "lucide-react";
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

const invoices = [
  { no: "INV-1042", customer: "Rahim Uddin", date: "1 Dec 2026", total: 2450, paid: 2450, status: "PAID" },
  { no: "INV-1041", customer: "Fatema Begum", date: "1 Dec 2026", total: 1320, paid: 1000, status: "PARTIAL" },
  { no: "INV-1040", customer: "Karim Store", date: "30 Nov 2026", total: 5800, paid: 0, status: "DUE" },
  { no: "INV-1039", customer: "Walk-in customer", date: "30 Nov 2026", total: 860, paid: 860, status: "PAID" },
  { no: "INV-1038", customer: "Rahim Uddin", date: "29 Nov 2026", total: 1975, paid: 1125, status: "PARTIAL" },
];

function statusBadge(status: string) {
  if (status === "PAID") return <Badge>Paid</Badge>;
  if (status === "PARTIAL") return <Badge variant="secondary">Partial</Badge>;
  return <Badge variant="destructive">Due</Badge>;
}

export default function InvoicesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Invoices</h1>
          <p className="text-sm text-muted-foreground">
            Create invoices and track paid and due amounts.
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> New invoice
        </Button>
      </div>

      <div className="rounded-xl border bg-card shadow-xs">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="text-right">Paid</TableHead>
              <TableHead className="text-right">Due</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">PDF</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.no}>
                <TableCell className="font-medium">{invoice.no}</TableCell>
                <TableCell>{invoice.customer}</TableCell>
                <TableCell className="text-muted-foreground">{invoice.date}</TableCell>
                <TableCell className="text-right">৳{invoice.total.toLocaleString()}</TableCell>
                <TableCell className="text-right">৳{invoice.paid.toLocaleString()}</TableCell>
                <TableCell className="text-right">
                  ৳{(invoice.total - invoice.paid).toLocaleString()}
                </TableCell>
                <TableCell>{statusBadge(invoice.status)}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" aria-label="Download PDF">
                    <Download className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

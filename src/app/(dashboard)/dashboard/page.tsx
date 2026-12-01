import {
  TrendingUp,
  Package,
  AlertTriangle,
  Wallet,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SalesChart } from "@/components/dashboard/sales-chart";

const stats = [
  {
    title: "Today's Sales",
    value: "৳19,700",
    description: "+12.5% from yesterday",
    icon: TrendingUp,
  },
  {
    title: "Stock Value",
    value: "৳1,84,250",
    description: "Across 6 products",
    icon: Package,
  },
  {
    title: "Low Stock Items",
    value: "1",
    description: "Needs restocking soon",
    icon: AlertTriangle,
  },
  {
    title: "Total Customer Due",
    value: "৳1,170",
    description: "From 2 customers",
    icon: Wallet,
  },
];

const lowStockItems = [
  { name: "Milk Powder 500g", stock: 4, alert: 5 },
];

const recentSales = [
  { id: "S-1042", items: "Miniket Rice 5kg × 2, Sugar 1kg × 1", total: "৳860", time: "10:24 AM" },
  { id: "S-1041", items: "Soybean Oil 2L × 1", total: "৳385", time: "9:58 AM" },
  { id: "S-1040", items: "Tea Leaf 200g × 3, Soap Bar × 4", total: "৳625", time: "9:31 AM" },
  { id: "S-1039", items: "Sugar 1kg × 5", total: "৳700", time: "8:47 AM" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Welcome back — here is what is happening in your shop today.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Sales — last 7 days</CardTitle>
            <CardDescription>Daily sales total in taka (৳).</CardDescription>
          </CardHeader>
          <CardContent>
            <SalesChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Low stock alert</CardTitle>
            <CardDescription>Products at or below the alert level.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {lowStockItems.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Alert level: {item.alert}
                  </p>
                </div>
                <Badge variant="destructive">{item.stock} left</Badge>
              </div>
            ))}
            <p className="text-xs text-muted-foreground">
              Restock these items to avoid running out.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent sales</CardTitle>
          <CardDescription>Latest sales recorded today.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentSales.map((sale) => (
              <div
                key={sale.id}
                className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0"
              >
                <div>
                  <p className="text-sm font-medium">{sale.items}</p>
                  <p className="text-xs text-muted-foreground">
                    {sale.id} · {sale.time}
                  </p>
                </div>
                <span className="text-sm font-semibold">{sale.total}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

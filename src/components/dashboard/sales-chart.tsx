"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { day: "Sat", sales: 12400, expenses: 2100 },
  { day: "Sun", sales: 15800, expenses: 1850 },
  { day: "Mon", sales: 11200, expenses: 1400 },
  { day: "Tue", sales: 18900, expenses: 2600 },
  { day: "Wed", sales: 16400, expenses: 1950 },
  { day: "Thu", sales: 21300, expenses: 3200 },
  { day: "Fri", sales: 19700, expenses: 1700 },
];

export function SalesChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 10, right: 8, left: 0, bottom: 0 }}
          barGap={6}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="var(--border)"
          />
          <XAxis
            dataKey="day"
            tickLine={false}
            axisLine={false}
            fontSize={12}
            tick={{ fill: "var(--muted-foreground)" }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            fontSize={12}
            tick={{ fill: "var(--muted-foreground)" }}
            tickFormatter={(value: number) => `৳${value / 1000}k`}
          />
          <Tooltip
            cursor={{ fill: "var(--muted)", opacity: 0.45 }}
            contentStyle={{
              backgroundColor: "var(--card)",
              borderColor: "var(--border)",
              borderRadius: "12px",
              boxShadow: "0 10px 25px -5px rgb(0 0 0 / 0.1)",
              fontSize: "12px",
            }}
            formatter={(value, name) => [
              `৳${Number(value).toLocaleString()}`,
              name === "sales" ? "Sales" : "Expenses",
            ]}
          />
          <Legend
            verticalAlign="top"
            align="right"
            iconType="circle"
            wrapperStyle={{ fontSize: "12px", paddingBottom: "12px" }}
            formatter={(value) => (value === "sales" ? "Sales" : "Expenses")}
          />
          <Bar
            dataKey="sales"
            radius={[6, 6, 0, 0]}
            fill="#059669"
            maxBarSize={28}
          />
          <Bar
            dataKey="expenses"
            radius={[6, 6, 0, 0]}
            fill="#f59e0b"
            maxBarSize={28}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

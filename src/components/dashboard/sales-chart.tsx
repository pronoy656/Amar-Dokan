"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { day: "Sat", sales: 12400 },
  { day: "Sun", sales: 15800 },
  { day: "Mon", sales: 11200 },
  { day: "Tue", sales: 18900 },
  { day: "Wed", sales: 16400 },
  { day: "Thu", sales: 21300 },
  { day: "Fri", sales: 19700 },
];

export function SalesChart() {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis
            tickLine={false}
            axisLine={false}
            fontSize={12}
            tickFormatter={(value: number) => `৳${value / 1000}k`}
          />
          <Tooltip
            formatter={(value) => [`৳${Number(value).toLocaleString()}`, "Sales"]}
          />
          <Bar dataKey="sales" radius={[6, 6, 0, 0]} fill="var(--primary)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

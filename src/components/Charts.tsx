"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ChannelSlice, RevenuePoint } from "@/lib/data";

const PIE_COLORS = ["#4f46e5", "#0ea5e9", "#22c55e", "#f59e0b", "#ec4899"];

function Card({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-base font-semibold">{title}</h2>
      <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
        {subtitle}
      </p>
      {children}
    </section>
  );
}

const tooltipStyle = {
  backgroundColor: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: "0.5rem",
  fontSize: "0.875rem",
} as const;

export function RevenueLineChart({ data }: { data: RevenuePoint[] }) {
  return (
    <Card title="Revenue trend" subtitle="Monthly revenue vs expenses (USD)">
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.3} />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <YAxis
              tick={{ fontSize: 12 }}
              stroke="#94a3b8"
              tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={(value) => [`$${Number(value).toLocaleString()}`, ""]}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="#4f46e5"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="expenses"
              name="Expenses"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export function RevenueBarChart({ data }: { data: RevenuePoint[] }) {
  return (
    <Card title="Monthly revenue" subtitle="Revenue by month (USD)">
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.3} />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <YAxis
              tick={{ fontSize: 12 }}
              stroke="#94a3b8"
              tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={(value) => [`$${Number(value).toLocaleString()}`, ""]}
            />
            <Bar dataKey="revenue" name="Revenue" fill="#4f46e5" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export function ChannelPieChart({ data }: { data: ChannelSlice[] }) {
  return (
    <Card title="Users by channel" subtitle="Where active users come from">
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="users"
              nameKey="channel"
              cx="50%"
              cy="50%"
              outerRadius={95}
              label={(props) => {
                const { payload, percent } = props as unknown as {
                  payload: ChannelSlice;
                  percent?: number;
                };
                return `${payload.channel} ${(((percent ?? 0) * 100).toFixed(0))}%`;
              }}
              labelLine={false}
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.channel}
                  fill={PIE_COLORS[index % PIE_COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={(value) => [Number(value).toLocaleString(), "Users"]}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

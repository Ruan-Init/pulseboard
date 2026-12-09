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

/* Violet-led palette, harmonized with the brand scale. */
const PIE_COLORS = ["#7c3aed", "#4f46e5", "#0ea5e9", "#10b981", "#f59e0b"];
const EXPENSES_STROKE = "#f59e0b";
const AXIS_TICK = "#8a88a3";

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
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-6">
      <h2 className="font-display text-base font-bold tracking-tight">
        {title}
      </h2>
      <p className="mb-4 text-sm text-muted">{subtitle}</p>
      {children}
    </section>
  );
}

const tooltipStyle = {
  backgroundColor: "var(--tooltip-bg)",
  border: "1px solid var(--tooltip-border)",
  borderRadius: "0.75rem",
  boxShadow:
    "0 10px 28px -14px rgb(109 40 217 / 0.25), 0 1px 2px rgb(25 20 48 / 0.06)",
  color: "var(--foreground)",
  fontSize: "0.875rem",
  padding: "0.5rem 0.75rem",
} as const;

export function RevenueLineChart({ data }: { data: RevenuePoint[] }) {
  return (
    <Card title="Revenue trend" subtitle="Monthly revenue vs expenses (USD)">
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id="revenueLine"
                x1="0"
                y1="0"
                x2="1"
                y2="0"
              >
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#4f46e5" />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#94a3b8"
              opacity={0.25}
            />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke={AXIS_TICK} />
            <YAxis
              tick={{ fontSize: 12 }}
              stroke={AXIS_TICK}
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
              stroke="url(#revenueLine)"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, strokeWidth: 2, stroke: "#ffffff" }}
            />
            <Line
              type="monotone"
              dataKey="expenses"
              name="Expenses"
              stroke={EXPENSES_STROKE}
              strokeWidth={2}
              strokeDasharray="6 3"
              dot={false}
              activeDot={{ r: 4, strokeWidth: 2, stroke: "#ffffff" }}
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
          <BarChart
            data={data}
            margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="revenueBar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#4f46e5" />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#94a3b8"
              opacity={0.25}
            />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke={AXIS_TICK} />
            <YAxis
              tick={{ fontSize: 12 }}
              stroke={AXIS_TICK}
              tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={(value) => [`$${Number(value).toLocaleString()}`, ""]}
            />
            <Bar
              dataKey="revenue"
              name="Revenue"
              fill="url(#revenueBar)"
              radius={[6, 6, 0, 0]}
            />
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
              innerRadius={58}
              outerRadius={95}
              paddingAngle={2}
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
                  stroke="var(--surface)"
                  strokeWidth={2}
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

import type { Kpi } from "@/lib/data";

function Sparkline({ values, positive }: { values: number[]; positive: boolean }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const points = values
    .map((v, i) => `${(i / (values.length - 1)) * 100},${28 - ((v - min) / range) * 24}`)
    .join(" ");
  const color = positive ? "#4f46e5" : "#dc2626";
  return (
    <svg
      viewBox="0 0 100 32"
      preserveAspectRatio="none"
      className="h-8 w-full"
      aria-hidden
    >
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function KpiCard({ kpi }: { kpi: Kpi }) {
  // For churn, a decrease is good; for everything else, an increase is good.
  const good = kpi.id === "churn" ? kpi.change < 0 : kpi.change > 0;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
        {kpi.label}
      </p>
      <p className="mt-1 text-2xl font-bold tracking-tight">{kpi.value}</p>
      <div className="mt-2 flex items-end justify-between gap-2">
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
            good
              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300"
              : "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300"
          }`}
        >
          {kpi.change > 0 ? "▲" : "▼"} {Math.abs(kpi.change).toFixed(1)}%
        </span>
        <span className="text-xs text-slate-400 dark:text-slate-500">
          vs last month
        </span>
      </div>
      <div className="mt-3">
        <Sparkline values={kpi.spark} positive={good} />
      </div>
    </div>
  );
}

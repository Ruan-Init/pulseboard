import type { Kpi } from "@/lib/data";

function Sparkline({
  id,
  values,
  positive,
}: {
  id: string;
  values: number[];
  positive: boolean;
}) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const points = values
    .map(
      (v, i) =>
        `${(i / (values.length - 1)) * 100},${28 - ((v - min) / range) * 24}`,
    )
    .join(" ");
  const areaPoints = `0,32 ${points} 100,32`;
  const gradientId = `spark-${id}`;
  /* Up-trend reads in brand red; a down-trend reads in muted grey — the
     ▲/▼ badge next to the number keeps the good/bad semantics. */
  const stroke = positive ? "#e11d2e" : "#a1a1aa";
  return (
    <svg
      viewBox="0 0 100 32"
      preserveAspectRatio="none"
      className="h-9 w-full"
      aria-hidden
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.28" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill={`url(#${gradientId})`} />
      <polyline
        points={points}
        fill="none"
        stroke={stroke}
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
    <div className="group relative overflow-hidden rounded-xl border border-border bg-surface p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-600/10 dark:hover:border-brand-500/50">
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-1 bg-brand"
      />
      <p className="text-xs font-semibold tracking-wider text-muted uppercase">
        {kpi.label}
      </p>
      <p className="mt-2 font-display text-[1.75rem] leading-none font-extrabold tracking-tight tabular-nums">
        {kpi.value}
      </p>
      <div className="mt-3 flex items-end justify-between gap-2">
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${
            good
              ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/20"
              : "bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-400/20"
          }`}
        >
          {kpi.change > 0 ? "▲" : "▼"} {Math.abs(kpi.change).toFixed(1)}%
        </span>
        <span className="text-xs text-faint">vs last month</span>
      </div>
      <div className="mt-3">
        <Sparkline id={kpi.id} values={kpi.spark} positive={good} />
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import type { DashboardData } from "@/lib/data";
import KpiCard from "@/components/KpiCard";
import {
  ChannelPieChart,
  RevenueBarChart,
  RevenueLineChart,
} from "@/components/Charts";
import CustomersTable from "@/components/CustomersTable";

function Skeleton({ className }: { className: string }) {
  return (
    <div
      className={`animate-pulse rounded-2xl bg-surface-muted ${className}`}
      aria-hidden
    />
  );
}

function LoadingState() {
  return (
    <div aria-label="Loading dashboard">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Skeleton className="h-36" />
        <Skeleton className="h-36" />
        <Skeleton className="h-36" />
        <Skeleton className="h-36" />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Skeleton className="h-80" />
        <Skeleton className="h-80" />
      </div>
      <Skeleton className="mt-4 h-80" />
      <Skeleton className="mt-4 h-96" />
    </div>
  );
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/dashboard")
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        return res.json() as Promise<DashboardData>;
      })
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch((err: unknown) => {
        if (!cancelled)
          setError(err instanceof Error ? err.message : "Failed to load data.");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-700 shadow-card dark:border-rose-900/60 dark:bg-rose-950/60 dark:text-rose-300">
        <p className="font-display font-semibold">Could not load the dashboard.</p>
        <p className="mt-1 text-sm">{error}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-4 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand-600/25 transition hover:bg-brand-strong"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!data) return <LoadingState />;

  return (
    <div>
      <div className="mb-6">
        <span
          aria-hidden
          className="mb-3 block h-1 w-10 rounded-full bg-brand"
        />
        <h1 className="font-display text-3xl font-extrabold tracking-tight">
          Overview
        </h1>
        <p className="mt-1 text-sm text-muted">
          Last 12 months · Updated just now · Demo data for illustration only
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.kpis.map((kpi) => (
          <KpiCard key={kpi.id} kpi={kpi} />
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <RevenueLineChart data={data.revenue} />
        <ChannelPieChart data={data.channels} />
      </div>

      <div className="mt-4">
        <RevenueBarChart data={data.revenue} />
      </div>

      <div className="mt-4">
        <CustomersTable customers={data.customers} />
      </div>
    </div>
  );
}

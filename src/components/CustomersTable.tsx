"use client";

import { useMemo, useState } from "react";
import type { Customer } from "@/lib/data";

const PAGE_SIZE = 8;

const statusStyles: Record<Customer["status"], string> = {
  Active:
    "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/20",
  Trial:
    "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-400/20",
  Churned:
    "bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-400/20",
};

const planStyles: Record<Customer["plan"], string> = {
  Enterprise:
    "bg-brand-50 text-brand-700 ring-brand-600/20 dark:bg-brand-500/10 dark:text-brand-300 dark:ring-brand-400/25",
  Pro: "bg-surface-muted text-muted ring-border-strong dark:ring-border",
  Free: "bg-surface-muted text-muted ring-border-strong dark:ring-border",
};

export default function CustomersTable({
  customers,
}: {
  customers: Customer[];
}) {
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState("All");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return customers.filter((c) => {
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q);
      const matchesPlan = plan === "All" || c.plan === plan;
      const matchesStatus = status === "All" || c.status === status;
      return matchesQuery && matchesPlan && matchesStatus;
    });
  }, [customers, query, plan, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  function resetPage() {
    setPage(1);
  }

  const inputClass =
    "rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground shadow-sm transition placeholder:text-faint hover:border-border-strong focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none dark:shadow-none";

  return (
    <section className="rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <span aria-hidden className="h-2.5 w-2.5 rounded-[3px] bg-brand" />
        <h2 className="font-display text-base font-extrabold tracking-tight">
          Customers
        </h2>
      </div>
      <p className="-mt-2 mb-4 text-sm text-muted">
        Search, filter and page through the customer list.
      </p>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            resetPage();
          }}
          placeholder="Search name, email or company…"
          aria-label="Search customers"
          className={`${inputClass} w-full sm:flex-1`}
        />
        <div className="flex gap-3">
          <select
            value={plan}
            onChange={(e) => {
              setPlan(e.target.value);
              resetPage();
            }}
            aria-label="Filter by plan"
            className={inputClass}
          >
            <option value="All">All plans</option>
            <option value="Free">Free</option>
            <option value="Pro">Pro</option>
            <option value="Enterprise">Enterprise</option>
          </select>
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              resetPage();
            }}
            aria-label="Filter by status"
            className={inputClass}
          >
            <option value="All">All statuses</option>
            <option value="Active">Active</option>
            <option value="Trial">Trial</option>
            <option value="Churned">Churned</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs font-semibold tracking-wider text-faint uppercase">
              <th className="py-2.5 pr-4">Customer</th>
              <th className="py-2.5 pr-4">Company</th>
              <th className="py-2.5 pr-4">Plan</th>
              <th className="py-2.5 pr-4">Status</th>
              <th className="py-2.5 pr-4 text-right">MRR</th>
              <th className="py-2.5 text-right">Joined</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((c) => (
              <tr
                key={c.id}
                className="border-b border-border/60 transition last:border-0 hover:bg-surface-muted/70 dark:hover:bg-surface-muted/40"
              >
                <td className="py-3 pr-4">
                  <div className="font-semibold">{c.name}</div>
                  <div className="text-xs text-muted">{c.email}</div>
                </td>
                <td className="py-3 pr-4">{c.company}</td>
                <td className="py-3 pr-4">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${planStyles[c.plan]}`}
                  >
                    {c.plan}
                  </span>
                </td>
                <td className="py-3 pr-4">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${statusStyles[c.status]}`}
                  >
                    {c.status}
                  </span>
                </td>
                <td className="py-3 pr-4 text-right font-medium tabular-nums">
                  {c.mrr > 0 ? `$${c.mrr.toLocaleString()}` : "—"}
                </td>
                <td className="py-3 text-right text-muted tabular-nums">
                  {c.joined}
                </td>
              </tr>
            ))}
            {pageRows.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="py-10 text-center text-muted"
                >
                  No customers match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 text-sm">
        <span className="text-muted">
          Showing {pageRows.length} of {filtered.length} customers — page{" "}
          {currentPage} of {totalPages}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-lg border border-border bg-surface px-3 py-1.5 font-medium shadow-sm transition hover:border-brand hover:text-brand disabled:opacity-40 disabled:hover:border-border disabled:hover:text-foreground dark:shadow-none"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-lg border border-border bg-surface px-3 py-1.5 font-medium shadow-sm transition hover:border-brand hover:text-brand disabled:opacity-40 disabled:hover:border-border disabled:hover:text-foreground dark:shadow-none"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}

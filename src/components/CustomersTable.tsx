"use client";

import { useMemo, useState } from "react";
import type { Customer } from "@/lib/data";

const PAGE_SIZE = 8;

const statusStyles: Record<Customer["status"], string> = {
  Active:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300",
  Trial:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300",
  Churned: "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300",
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
    "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100";

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-base font-semibold">Customers</h2>
      <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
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
            <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <th className="py-2 pr-4 font-medium">Customer</th>
              <th className="py-2 pr-4 font-medium">Company</th>
              <th className="py-2 pr-4 font-medium">Plan</th>
              <th className="py-2 pr-4 font-medium">Status</th>
              <th className="py-2 pr-4 text-right font-medium">MRR</th>
              <th className="py-2 text-right font-medium">Joined</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((c) => (
              <tr
                key={c.id}
                className="border-b border-slate-100 last:border-0 dark:border-slate-800"
              >
                <td className="py-3 pr-4">
                  <div className="font-medium">{c.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {c.email}
                  </div>
                </td>
                <td className="py-3 pr-4">{c.company}</td>
                <td className="py-3 pr-4">{c.plan}</td>
                <td className="py-3 pr-4">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${statusStyles[c.status]}`}
                  >
                    {c.status}
                  </span>
                </td>
                <td className="py-3 pr-4 text-right">
                  {c.mrr > 0 ? `$${c.mrr.toLocaleString()}` : "—"}
                </td>
                <td className="py-3 text-right">{c.joined}</td>
              </tr>
            ))}
            {pageRows.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="py-8 text-center text-slate-500 dark:text-slate-400"
                >
                  No customers match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-slate-500 dark:text-slate-400">
          Showing {pageRows.length} of {filtered.length} customers — page{" "}
          {currentPage} of {totalPages}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-lg border border-slate-300 px-3 py-1.5 disabled:opacity-40 dark:border-slate-700"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-lg border border-slate-300 px-3 py-1.5 disabled:opacity-40 dark:border-slate-700"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}

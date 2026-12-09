# Pulseboard

A SaaS analytics dashboard — KPI cards, revenue charts, a user-acquisition
breakdown and a searchable customer table, with a dark-mode toggle.

> **Demo data:** every metric, chart series and customer in this project is
> fictional mock data served by the `/api/dashboard` route, for demonstration
> purposes only. No real user data is involved.

## Features

- KPI cards (MRR, active users, conversion rate, churn) with trend badges and
  sparklines
- Charts built with Recharts: revenue line chart, monthly revenue bar chart,
  users-by-channel pie chart
- Customer table with live search, plan/status filters and pagination
- Dark mode toggle (persisted in `localStorage`, respects the OS preference
  on first visit)
- Loading skeletons while the dashboard data is fetched, plus an error state
  with retry
- Fully responsive layout (mobile → desktop)

## Stack

- **Next.js 16.5.1** (App Router, React 19.3.1, Turbopack)
- **TypeScript** (strict mode)
- **Tailwind CSS 4.3.3**
- **Recharts 3.11.3**

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Run with Docker

```bash
docker build -t pulseboard .
docker run -p 3000:3000 pulseboard
```

## Architecture decisions

- The dashboard is a client component that fetches its data from the
  `GET /api/dashboard` route, so the UI, the loading states and the data
  layer stay decoupled — the route can later be swapped for a real database
  or analytics service without touching the components.
- All mock data lives in one typed module (`src/lib/data.ts`) with exported
  TypeScript types, so every chart and the table share a single source of
  truth for the demo dataset.
- Dark mode is class-based (Tailwind v4 `@custom-variant dark`) with a small
  inline script in the layout that applies the saved theme before first
  paint, avoiding a flash of the wrong theme.
- Charts are split into small components (`Charts.tsx`, `KpiCard.tsx`,
  `CustomersTable.tsx`) around a single `Dashboard` container that owns
  fetching, loading and error states.

## What I would do next

- Replace the mock API route with a real data source (e.g. Postgres +
  Prisma) and add server-side aggregation for the KPIs.
- Add date-range selection and per-plan filtering for the charts.
- Add authentication and role-based access, plus CSV export for the
  customer table.
- Add unit tests for the table filtering/pagination logic and e2e tests
  for the dashboard flow.

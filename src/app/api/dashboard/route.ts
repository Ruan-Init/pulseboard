import { NextResponse } from "next/server";
import { dashboardData } from "@/lib/data";

// GET /api/dashboard — returns the demo dashboard dataset.
// All data is mock data for demonstration purposes only.
export async function GET() {
  // Small artificial delay so loading states are visible in the UI.
  await new Promise((resolve) => setTimeout(resolve, 350));
  return NextResponse.json(dashboardData);
}

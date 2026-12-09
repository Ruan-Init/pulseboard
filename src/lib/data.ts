// ---------------------------------------------------------------------------
// Mock data for Pulseboard.
// All data in this file is fictional and for demonstration purposes only.
// In a real product this would come from a database / analytics service.
// ---------------------------------------------------------------------------

export type Kpi = {
  id: string;
  label: string;
  value: string;
  change: number; // % vs previous period
  spark: number[];
};

export type RevenuePoint = {
  month: string;
  revenue: number;
  expenses: number;
};

export type ChannelSlice = {
  channel: string;
  users: number;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  company: string;
  plan: "Free" | "Pro" | "Enterprise";
  status: "Active" | "Trial" | "Churned";
  mrr: number;
  joined: string;
};

export type DashboardData = {
  kpis: Kpi[];
  revenue: RevenuePoint[];
  channels: ChannelSlice[];
  customers: Customer[];
};

export const dashboardData: DashboardData = {
  kpis: [
    {
      id: "revenue",
      label: "Monthly Recurring Revenue",
      value: "$48,290",
      change: 12.4,
      spark: [32, 34, 33, 38, 41, 39, 44, 47, 45, 48, 50, 48],
    },
    {
      id: "users",
      label: "Active Users",
      value: "12,847",
      change: 8.1,
      spark: [9, 10, 9, 11, 12, 11, 12, 13, 12, 13, 13, 13],
    },
    {
      id: "conversion",
      label: "Conversion Rate",
      value: "3.8%",
      change: 0.6,
      spark: [3.1, 3.2, 3.0, 3.4, 3.5, 3.3, 3.6, 3.7, 3.5, 3.8, 3.9, 3.8],
    },
    {
      id: "churn",
      label: "Churn Rate",
      value: "1.9%",
      change: -0.4,
      spark: [2.6, 2.5, 2.7, 2.4, 2.3, 2.4, 2.2, 2.1, 2.2, 2.0, 1.9, 1.9],
    },
  ],
  revenue: [
    { month: "Jan", revenue: 32400, expenses: 21800 },
    { month: "Feb", revenue: 34100, expenses: 22400 },
    { month: "Mar", revenue: 35800, expenses: 23100 },
    { month: "Apr", revenue: 38200, expenses: 23900 },
    { month: "May", revenue: 36900, expenses: 24600 },
    { month: "Jun", revenue: 40500, expenses: 25100 },
    { month: "Jul", revenue: 42800, expenses: 25800 },
    { month: "Aug", revenue: 44100, expenses: 26200 },
    { month: "Sep", revenue: 45900, expenses: 26900 },
    { month: "Oct", revenue: 47200, expenses: 27400 },
    { month: "Nov", revenue: 46800, expenses: 27100 },
    { month: "Dec", revenue: 48290, expenses: 27900 },
  ],
  channels: [
    { channel: "Organic Search", users: 4820 },
    { channel: "Paid Ads", users: 3140 },
    { channel: "Social Media", users: 2680 },
    { channel: "Referral", users: 1520 },
    { channel: "Email", users: 687 },
  ],
  customers: [
    { id: "c01", name: "Amelia Hart", email: "amelia@northwind.io", company: "Northwind", plan: "Enterprise", status: "Active", mrr: 2490, joined: "2025-02-14" },
    { id: "c02", name: "Bruno Almeida", email: "bruno@atlaslabs.co", company: "Atlas Labs", plan: "Pro", status: "Active", mrr: 490, joined: "2025-03-02" },
    { id: "c03", name: "Camila Duarte", email: "camila@finchpay.com", company: "FinchPay", plan: "Pro", status: "Trial", mrr: 0, joined: "2026-11-28" },
    { id: "c04", name: "Daniel Okafor", email: "daniel@orbitstack.dev", company: "OrbitStack", plan: "Enterprise", status: "Active", mrr: 1990, joined: "2024-11-19" },
    { id: "c05", name: "Elena Petrova", email: "elena@lumenhealth.org", company: "Lumen Health", plan: "Pro", status: "Active", mrr: 490, joined: "2025-06-11" },
    { id: "c06", name: "Felipe Ramos", email: "felipe@kavocoffee.com", company: "Kavo Coffee", plan: "Free", status: "Active", mrr: 0, joined: "2026-01-05" },
    { id: "c07", name: "Grace Liu", email: "grace@datapulse.ai", company: "DataPulse", plan: "Enterprise", status: "Active", mrr: 2990, joined: "2024-08-23" },
    { id: "c08", name: "Hugo Ferreira", email: "hugo@nexatravel.com", company: "Nexa Travel", plan: "Pro", status: "Churned", mrr: 0, joined: "2025-01-30" },
    { id: "c09", name: "Ingrid Bauer", email: "ingrid@bluepeak.de", company: "Bluepeak", plan: "Pro", status: "Active", mrr: 490, joined: "2025-09-17" },
    { id: "c10", name: "João Pedro Lima", email: "joao@vertexsoft.com.br", company: "VertexSoft", plan: "Free", status: "Trial", mrr: 0, joined: "2026-12-01" },
    { id: "c11", name: "Karen Walsh", email: "karen@harborandco.com", company: "Harbor & Co", plan: "Enterprise", status: "Active", mrr: 2490, joined: "2025-04-08" },
    { id: "c12", name: "Lucas Meyer", email: "lucas@quickship.io", company: "QuickShip", plan: "Pro", status: "Active", mrr: 490, joined: "2025-07-21" },
    { id: "c13", name: "Mariana Costa", email: "mariana@bloomstudio.com", company: "Bloom Studio", plan: "Free", status: "Churned", mrr: 0, joined: "2025-05-14" },
    { id: "c14", name: "Noah Kim", email: "noah@pixelforge.gg", company: "PixelForge", plan: "Pro", status: "Trial", mrr: 0, joined: "2026-11-20" },
    { id: "c15", name: "Olivia Chen", email: "olivia@cloudnine.app", company: "CloudNine", plan: "Enterprise", status: "Active", mrr: 3490, joined: "2024-12-02" },
    { id: "c16", name: "Pedro Santos", email: "pedro@agroverde.com.br", company: "AgroVerde", plan: "Pro", status: "Active", mrr: 490, joined: "2025-10-09" },
    { id: "c17", name: "Rachel Adams", email: "rachel@sunrisebank.com", company: "Sunrise Bank", plan: "Enterprise", status: "Active", mrr: 2990, joined: "2025-02-26" },
    { id: "c18", name: "Rafael Torres", email: "rafael@mediaroom.tv", company: "MediaRoom", plan: "Free", status: "Active", mrr: 0, joined: "2026-02-12" },
    { id: "c19", name: "Sofia Rossi", email: "sofia@bellacasa.it", company: "BellaCasa", plan: "Pro", status: "Churned", mrr: 0, joined: "2025-03-19" },
    { id: "c20", name: "Tom Becker", email: "tom@werkzeug.de", company: "Werkzeug GmbH", plan: "Pro", status: "Active", mrr: 490, joined: "2025-08-05" },
    { id: "c21", name: "Valentina Ruiz", email: "valentina@andina.co", company: "Andina", plan: "Enterprise", status: "Trial", mrr: 0, joined: "2026-12-03" },
    { id: "c22", name: "William Park", email: "william@hanriver.kr", company: "Han River", plan: "Pro", status: "Active", mrr: 490, joined: "2025-06-27" },
    { id: "c23", name: "Yuki Tanaka", email: "yuki@sakura-tech.jp", company: "Sakura Tech", plan: "Free", status: "Active", mrr: 0, joined: "2026-01-19" },
    { id: "c24", name: "Zoe Martin", email: "zoe@atelierfr.fr", company: "Atelier FR", plan: "Pro", status: "Active", mrr: 490, joined: "2025-11-06" },
  ],
};

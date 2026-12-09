import type { Metadata } from "next";
import { Archivo, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import ThemeToggle from "@/components/ThemeToggle";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pulseboard — SaaS Analytics Dashboard",
  description:
    "Pulseboard is a demo SaaS analytics dashboard with KPIs, revenue charts and customer data.",
  openGraph: {
    title: "Pulseboard — SaaS Analytics Dashboard",
    description:
      "A demo SaaS analytics dashboard built with Next.js 16, TypeScript and Tailwind CSS.",
    type: "website",
    images: [
      {
        url: "https://pulseboard-ashy-tau.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Pulseboard — SaaS Analytics Dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pulseboard — SaaS Analytics Dashboard",
    description:
      "A demo SaaS analytics dashboard built with Next.js 16, TypeScript and Tailwind CSS.",
    images: ["https://pulseboard-ashy-tau.vercel.app/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Apply the saved theme before first paint to avoid a flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('pulseboard-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full bg-background font-sans text-foreground">
        <div
          aria-hidden
          className="h-1 bg-gradient-to-r from-brand-700 via-brand-500 to-brand-400"
        />
        <header className="sticky top-0 z-10 border-b border-border bg-surface/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand font-display text-base font-black text-white shadow-lg shadow-brand-600/30"
              >
                P
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight">
                Pulseboard<span className="text-brand">.</span>
              </span>
              <span className="hidden rounded-full border border-brand-200 bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 sm:inline dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300">
                Demo data
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden text-sm font-medium text-muted md:block">
                SaaS Analytics
              </span>
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
          {children}
        </main>
        <footer className="mx-auto w-full max-w-7xl px-4 pb-8 text-center text-xs text-faint sm:px-6">
          Pulseboard — demo dashboard. All metrics and customers are fictional
          sample data.
        </footer>
      </body>
    </html>
  );
}

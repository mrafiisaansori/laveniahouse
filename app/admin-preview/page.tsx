import Link from "next/link";
import {
  ArrowUpRight,
  BellDot,
  Building2,
  CirclePlus,
  LayoutDashboard,
  MessageSquareMore,
  Search,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { properties } from "@/data/properties";

const dashboardStats = [
  { label: "Total Listing", value: "24", detail: "+6 bulan ini", icon: Building2 },
  { label: "Inquiry Masuk", value: "186", detail: "+18% conversion", icon: MessageSquareMore },
  { label: "Closing Rate", value: "32%", detail: "pipeline sehat", icon: TrendingUp },
  { label: "Tim Marketing", value: "12", detail: "siap follow up", icon: Users },
];

const recentInquiries = [
  { name: "Rafi A.", interest: "Lavenia Smart Cluster", source: "WhatsApp", status: "Hot lead" },
  { name: "Mira K.", interest: "Lavenia Hills Estate", source: "Instagram", status: "Scheduled survey" },
  { name: "Dimas P.", interest: "Lavenia City View", source: "Form website", status: "Need follow-up" },
];

const monthlyPerformance = [
  { label: "Jan", height: "h-20" },
  { label: "Feb", height: "h-28" },
  { label: "Mar", height: "h-24" },
  { label: "Apr", height: "h-36" },
  { label: "Mei", height: "h-32" },
  { label: "Jun", height: "h-40" },
];

const sidebarItems: Array<{ label: string; icon: LucideIcon }> = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Properti", icon: Building2 },
  { label: "Inquiry", icon: MessageSquareMore },
  { label: "Performance", icon: TrendingUp },
  { label: "Activity", icon: BellDot },
];

export default function AdminPreviewPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(76,201,240,0.16),transparent_20%),radial-gradient(circle_at_top_right,rgba(146,88,255,0.18),transparent_26%),linear-gradient(180deg,#040712_0%,#071023_100%)] px-4 py-6 text-white md:px-6">
      <div className="mx-auto flex max-w-7xl gap-6 lg:min-h-[calc(100vh-3rem)]">
        <aside className="glass-panel hidden w-[280px] flex-col rounded-[34px] p-5 lg:flex">
          <div className="rounded-[28px] border border-white/10 bg-white/6 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Admin Preview</p>
            <h1 className="mt-3 font-display text-4xl text-white">Lavenia House</h1>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Preview UI dashboard untuk presentasi client. Dapat dikembangkan menjadi admin panel
              sungguhan dengan autentikasi, CRM, analytics, dan manajemen konten.
            </p>
          </div>

          <nav className="mt-6 space-y-2 text-sm">
            {sidebarItems.map(({ label, icon: Icon }) => {
              return (
                <button
                  key={label}
                  type="button"
                  className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-slate-300 transition hover:bg-white/8 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto rounded-[28px] border border-cyan-300/18 bg-[linear-gradient(135deg,rgba(76,201,240,0.16),rgba(146,88,255,0.16))] p-5">
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-100">Next Phase</p>
            <h2 className="mt-3 text-xl font-semibold text-white">Siap jadi admin panel real.</h2>
            <p className="mt-3 text-sm leading-7 text-slate-200">
              Integrasikan login admin, CRUD listing, lead management, dan laporan performa tim.
            </p>
          </div>
        </aside>

        <section className="flex-1">
          <div className="glass-panel rounded-[34px] p-5 md:p-6">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs uppercase tracking-[0.28em] text-cyan-100">
                  <Sparkles className="h-4 w-4" />
                  Dashboard Preview
                </p>
                <h1 className="mt-4 font-display text-4xl md:text-5xl">
                  Futuristic admin experience untuk tim properti.
                </h1>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/6 px-4 py-3 text-sm text-slate-300">
                  <Search className="h-4 w-4" />
                  Cari properti, lead, atau lokasi
                </div>
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold !text-slate-950"
                >
                  <CirclePlus className="h-4 w-4" />
                  Tambah Properti
                </button>
              </div>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {dashboardStats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div key={stat.label} className="rounded-[28px] border border-white/10 bg-white/6 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm text-slate-400">{stat.label}</p>
                        <p className="mt-3 text-4xl font-semibold text-white">{stat.value}</p>
                      </div>
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-slate-300">{stat.detail}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
              <div className="rounded-[30px] border border-white/10 bg-white/6 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-cyan-100">Property Table</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">Listing terbaru</h2>
                  </div>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-white"
                  >
                    Kembali ke landing
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="mt-5 overflow-x-auto">
                  <table className="min-w-full text-left text-sm">
                    <thead className="text-slate-400">
                      <tr>
                        <th className="pb-4 font-medium">Properti</th>
                        <th className="pb-4 font-medium">Lokasi</th>
                        <th className="pb-4 font-medium">Status</th>
                        <th className="pb-4 font-medium">Harga</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/8">
                      {properties.slice(0, 6).map((property) => (
                        <tr key={property.id}>
                          <td className="py-4">
                            <div>
                              <p className="font-medium text-white">{property.name}</p>
                              <p className="mt-1 text-xs uppercase tracking-[0.22em] text-slate-400">
                                {property.category}
                              </p>
                            </div>
                          </td>
                          <td className="py-4 text-slate-300">{property.location}</td>
                          <td className="py-4">
                            <span className="rounded-full border border-white/10 bg-white/6 px-3 py-2 text-xs text-cyan-100">
                              {property.status}
                            </span>
                          </td>
                          <td className="py-4 text-white">{property.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-[30px] border border-white/10 bg-white/6 p-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-cyan-100">Recent Inquiry</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Lead terbaru</h2>
                  <div className="mt-5 space-y-4">
                    {recentInquiries.map((inquiry) => (
                      <div key={inquiry.name} className="rounded-[24px] border border-white/10 bg-slate-950/40 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-medium text-white">{inquiry.name}</p>
                            <p className="mt-1 text-sm text-slate-300">{inquiry.interest}</p>
                          </div>
                          <span className="rounded-full border border-cyan-300/18 bg-cyan-400/10 px-3 py-2 text-xs uppercase tracking-[0.2em] text-cyan-100">
                            {inquiry.source}
                          </span>
                        </div>
                        <p className="mt-4 text-sm text-slate-400">{inquiry.status}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] p-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-cyan-100">Monthly Performance</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Pipeline growth</h2>
                  <div className="mt-6 flex items-end gap-3">
                    {monthlyPerformance.map((item, index) => (
                      <div key={item.label} className="flex flex-1 flex-col items-center gap-3">
                        <div
                          className={`w-full rounded-t-[20px] bg-[linear-gradient(180deg,rgba(76,201,240,0.95),rgba(146,88,255,0.85))] ${item.height} ${index === monthlyPerformance.length - 1 ? "shadow-[0_0_30px_rgba(76,201,240,0.35)]" : ""}`}
                        />
                        <span className="text-xs uppercase tracking-[0.24em] text-slate-400">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

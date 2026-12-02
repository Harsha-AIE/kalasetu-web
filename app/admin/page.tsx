"use client";

import {
  Banknote,
  Landmark,
  LifeBuoy,
  ShieldAlert,
  Users,
  Tag,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { adminApi, type AdminDashboard, type Kpi, type SeriesPoint } from "../../lib/adminApi";
import { useAdmin } from "../../components/admin/AdminAuth";
import {
  PageHeader,
  StatCard,
  Card,
  Spinner,
  ErrorBanner,
  EmptyState,
  useAsync,
} from "../../components/admin/ui";

const KPI_META: Record<string, { icon: React.ReactNode; tone: "gold" | "terracotta" | "forest" | "maroon" | "sky" | "amber" | "rose" }> = {
  heldInEscrow: { icon: <Landmark size={22} />, tone: "maroon" },
  payoutRequests: { icon: <Banknote size={22} />, tone: "amber" },
  openTickets: { icon: <LifeBuoy size={22} />, tone: "sky" },
  pendingVerification: { icon: <ShieldAlert size={22} />, tone: "rose" },
  waitlist: { icon: <Users size={22} />, tone: "terracotta" },
  verifiedArtists: { icon: <Users size={22} />, tone: "forest" },
  liveArtworks: { icon: <Tag size={22} />, tone: "gold" },
  ordersThisMonth: { icon: <ShoppingBag size={22} />, tone: "terracotta" },
  grossThisMonth: { icon: <TrendingUp size={22} />, tone: "forest" },
};

// The backend returns "Needs attention" links in its own D-screen URL scheme
// (e.g. /admin/verification, /admin/orders/{code}, /admin/artworks?...). Those
// do not match the web admin routes, so map each kind to the real page here.
const ATTENTION_ROUTE: Record<string, string> = {
  verification: "/admin/approvals",
  payouts: "/admin/escrow",
  claim: "/admin/escrow",
  pickup: "/admin/escrow",
  artwork_review: "/admin/pricing",
  ticket: "/admin/support",
};

function attentionHref(kind: string): string {
  return ATTENTION_ROUTE[kind] ?? "/admin";
}

function BarChart({ points, secondary = false }: { points: SeriesPoint[]; secondary?: boolean }) {
  const max = Math.max(1, ...points.map((p) => Math.max(p.value, p.secondary ?? 0)));
  return (
    <div className="bars">
      {points.map((p) => (
        <div className="bar-col" key={p.label} title={`${p.label}: ${p.value}${p.secondary != null ? ` / ${p.secondary}` : ""}`}>
          <div className="bar" style={{ height: `${Math.max(4, (p.value / max) * 100)}%` }} />
          {secondary && p.secondary != null ? (
            <div className="bar secondary" style={{ height: `${Math.max(4, (p.secondary / max) * 100)}%` }} />
          ) : null}
          <div className="bar-label">{p.label}</div>
        </div>
      ))}
    </div>
  );
}

export default function AdminDashboardPage() {
  const { admin } = useAdmin();
  const { data, loading, error, reload } = useAsync<AdminDashboard>(() => adminApi.dashboard(), []);

  return (
    <>
      <PageHeader
        title={`Namaste, ${admin?.name?.split(" ")[0] ?? "admin"}`}
        subtitle="The KalaSetu control center — every figure below is live from the marketplace."
      />

      {error ? <ErrorBanner message={error} onRetry={reload} /> : null}
      {loading ? <Spinner /> : null}

      {data ? (
        <>
          <div className="admin-stats-grid">
            {data.kpis.map((k: Kpi) => {
              const meta = KPI_META[k.key] ?? { icon: <TrendingUp size={22} />, tone: "gold" as const };
              return (
                <StatCard
                  key={k.key}
                  label={k.label}
                  value={k.display}
                  hint={k.hint}
                  icon={meta.icon}
                  tone={meta.tone}
                />
              );
            })}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", alignItems: "start" }}>
            <Card title="Needs attention">
              {data.attention.length === 0 ? (
                <EmptyState message="Nothing needs your attention right now." />
              ) : (
                <div className="attention-list">
                  {data.attention.map((a, i) => (
                    <Link key={i} className="attention-item" href={attentionHref(a.kind)}>
                      <span className={`dot ${a.severity}`} />
                      <div className="ai-main">
                        <div className="ai-title">{a.title}</div>
                        <div className="ai-detail">{a.detail}</div>
                      </div>
                      <span className="ai-action">{a.actionLabel} →</span>
                    </Link>
                  ))}
                </div>
              )}
            </Card>

            <Card title="Order pipeline">
              {Object.keys(data.pipeline).length === 0 ? (
                <EmptyState message="No orders in the pipeline this month." />
              ) : (
                <div className="kv">
                  {Object.entries(data.pipeline).map(([status, n]) => (
                    <div key={status} style={{ display: "contents" }}>
                      <dt>{status.replace(/_/g, " ")}</dt>
                      <dd style={{ fontWeight: 700, color: "var(--kk-maroon)" }}>{n}</dd>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", marginTop: "0.25rem" }}>
            <Card title="Sales this month">
              {data.salesDaily.length === 0 ? <EmptyState message="No sales data yet." /> : <BarChart points={data.salesDaily} />}
            </Card>
            <Card title="Waitlist (artists / buyers)">
              {data.waitlistWeekly.length === 0 ? <EmptyState message="No waitlist data yet." /> : <BarChart points={data.waitlistWeekly} secondary />}
            </Card>
          </div>

          <Card title="Waitlist sources" className="admin-content-card">
            {data.waitlistSources.length === 0 ? (
              <EmptyState message="No waitlist sources recorded." />
            ) : (
              <div className="kv">
                {data.waitlistSources.map((s) => (
                  <div key={s.label} style={{ display: "contents" }}>
                    <dt>{s.label}</dt>
                    <dd style={{ fontWeight: 700, color: "var(--kk-maroon)" }}>{s.value}</dd>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </>
      ) : null}

      {!loading && !data && !error ? <EmptyState message="No dashboard data." /> : null}
    </>
  );
}

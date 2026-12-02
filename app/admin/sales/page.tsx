"use client";

import { Banknote, ShoppingBag, Percent, Truck, Receipt } from "lucide-react";
import { adminApi, type SalesReport, type SeriesPoint } from "../../../lib/adminApi";
import { PageHeader, Card, StatCard, Spinner, ErrorBanner, EmptyState, formatINR, formatDate, useAsync } from "../../../components/admin/ui";

function BarChart({ points }: { points: SeriesPoint[] }) {
  const max = Math.max(1, ...points.map((p) => Math.max(p.value, p.secondary ?? 0)));
  return (
    <div className="bars" style={{ height: 200 }}>
      {points.map((p) => (
        <div className="bar-col" key={p.label} title={`${p.label}: ${p.value}`}>
          <div className="bar" style={{ height: `${Math.max(4, (p.value / max) * 100)}%` }} />
          <div className="bar-label">{p.label}</div>
        </div>
      ))}
    </div>
  );
}

export default function SalesPage() {
  const { data, loading, error, reload } = useAsync<SalesReport>(() => adminApi.salesReport(), []);

  return (
    <>
      <PageHeader
        title="Sales Analytics"
        subtitle="Commercial performance straight from the orders collection."
        actions={
          <button className="btn-secondary" onClick={reload}>
            Refresh
          </button>
        }
      />

      {error ? <ErrorBanner message={error} onRetry={reload} /> : null}
      {loading ? <Spinner /> : null}

      {data ? (
        <>
          <div className="admin-stats-grid">
            <StatCard label="Gross sales" value={formatINR(data.gross)} hint={`${data.orders} orders`} icon={<Banknote size={22} />} tone="forest" />
            <StatCard label="Commission" value={formatINR(data.commission)} icon={<Percent size={22} />} tone="maroon" />
            <StatCard label="GST collected" value={formatINR(data.gstCollected)} icon={<Receipt size={22} />} tone="gold" />
            <StatCard label="Shipping collected" value={formatINR(data.shippingCollected)} icon={<Truck size={22} />} tone="sky" />
            <StatCard label="Average order" value={formatINR(data.averageOrder)} icon={<ShoppingBag size={22} />} tone="terracotta" />
          </div>

          <Card title={`Daily sales (${formatDate(data.fromDate)} → ${formatDate(data.toDate)})`}>
            {data.daily.length === 0 ? <EmptyState message="No sales in this period." /> : <BarChart points={data.daily} />}
          </Card>

          <Card title="Revenue by art form">
            {data.byArtForm.length === 0 ? (
              <EmptyState message="No sales to break down." />
            ) : (
              <div className="kv">
                {data.byArtForm.map((s) => (
                  <div key={s.label} style={{ display: "contents" }}>
                    <dt>{s.label}</dt>
                    <dd style={{ fontWeight: 700, color: "var(--kk-maroon)" }}>{formatINR(s.value)}</dd>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </>
      ) : null}

      {!loading && !data && !error ? <EmptyState message="No sales data." /> : null}
    </>
  );
}

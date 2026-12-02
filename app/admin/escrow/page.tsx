"use client";

import { useState } from "react";
import { Landmark, Banknote, CheckCircle2, XCircle, Snowflake } from "lucide-react";
import { adminApi, type Payout, type EscrowSummary } from "../../../lib/adminApi";
import { useAdmin } from "../../../components/admin/AdminAuth";
import {
  PageHeader,
  Card,
  StatCard,
  Spinner,
  ErrorBanner,
  EmptyState,
  formatINR,
  formatDate,
  useAsync,
} from "../../../components/admin/ui";

function promptText(title: string): string | null {
  const v = typeof window !== "undefined" ? window.prompt(title) : null;
  return v && v.trim() ? v.trim() : null;
}

export default function EscrowPage() {
  const { can } = useAdmin();
  const [tick, setTick] = useState(0);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const summary = useAsync<EscrowSummary>(() => adminApi.escrowSummary(), [tick]);
  const payouts = useAsync<Payout[]>(() => adminApi.payouts("requested"), [tick]);

  const act = async (fn: () => Promise<unknown>) => {
    setBusy("working");
    setError(null);
    try {
      await fn();
      setTick((t) => t + 1);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Action failed");
    } finally {
      setBusy(null);
    }
  };

  const canApprove = can("payouts.approve");

  const s = summary.data;

  return (
    <>
      <PageHeader
        title="Escrow & Payout Release"
        subtitle="The Raksha Ledger — every figure is computed by the backend from live orders."
        actions={
          <button className="btn-secondary" onClick={() => setTick((t) => t + 1)}>
            Refresh
          </button>
        }
      />

      {error ? <ErrorBanner message={error} onRetry={() => setTick((t) => t + 1)} /> : null}
      {summary.error ? <ErrorBanner message={summary.error} onRetry={summary.reload} /> : null}
      {summary.loading ? <Spinner /> : null}

      {s ? (
        <div className="admin-stats-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
          <StatCard label="Held in escrow" value={formatINR(s.heldInEscrow)} icon={<Landmark size={22} />} tone="maroon" />
          <StatCard label="On hold" value={formatINR(s.onHold.amount)} hint={`${s.onHold.count} entries`} icon={<Snowflake size={22} />} tone="amber" />
          <StatCard label="Frozen" value={formatINR(s.frozen.amount)} hint={`${s.frozen.count} entries`} icon={<Snowflake size={22} />} tone="rose" />
          <StatCard label="Available" value={formatINR(s.available.amount)} hint={`${s.available.count} entries`} icon={<Banknote size={22} />} tone="forest" />
          <StatCard label="Requested" value={formatINR(s.requested.amount)} hint={`${s.requested.count} payouts`} icon={<Banknote size={22} />} tone="gold" />
          <StatCard label="Paid this month" value={formatINR(s.paidThisMonth.amount)} hint={`${s.paidThisMonth.count} payouts`} icon={<CheckCircle2 size={22} />} tone="sky" />
        </div>
      ) : null}

      <Card title="Pending payout requests">
        {payouts.error ? <ErrorBanner message={payouts.error} onRetry={payouts.reload} /> : null}
        {payouts.loading ? <Spinner /> : null}
        {payouts.data && payouts.data.length === 0 ? <EmptyState message="No payout requests waiting for approval." /> : null}
        {payouts.data && payouts.data.length > 0 ? (
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Artist</th>
                  <th>Amount</th>
                  <th>Orders</th>
                  <th>Payout method</th>
                  <th>Requested</th>
                  <th style={{ textAlign: "right" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {payouts.data.map((p) => (
                  <tr key={p.id}>
                    <td style={{ fontWeight: 600, color: "var(--kk-maroon)" }}>{p.artistName || "—"}</td>
                    <td style={{ fontWeight: 700 }}>{formatINR(p.amount)}</td>
                    <td style={{ color: "var(--kk-muted)", fontSize: "0.85rem" }}>{p.orderCodes.join(", ")}</td>
                    <td style={{ fontSize: "0.85rem" }}>{p.method.label}</td>
                    <td style={{ color: "var(--kk-muted)" }}>{formatDate(p.requestedAt)}</td>
                    <td style={{ textAlign: "right" }}>
                      {canApprove ? (
                        <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
                          <button className="btn-approve" style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }} disabled={busy !== null} onClick={() => {
                            const utr = promptText("Enter the UTR / transaction reference");
                            if (utr) act(() => adminApi.approvePayout(p.id, utr));
                          }}>
                            Approve
                          </button>
                          <button className="btn-decline" style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }} disabled={busy !== null} onClick={() => {
                            const reason = promptText("Reason for rejecting this payout?");
                            if (reason) act(() => adminApi.rejectPayout(p.id, reason));
                          }}>
                            <XCircle size={13} /> Reject
                          </button>
                        </div>
                      ) : (
                        <span style={{ color: "var(--kk-muted)", fontSize: "0.8rem" }}>No permission</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </Card>
    </>
  );
}

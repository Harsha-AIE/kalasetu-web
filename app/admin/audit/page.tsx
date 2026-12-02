"use client";

import { useEffect, useState } from "react";
import { Download, Search } from "lucide-react";
import { adminApi, downloadAdminCsv, type AuditEntry } from "../../../lib/adminApi";
import {
  PageHeader,
  Card,
  Spinner,
  ErrorBanner,
  EmptyState,
  formatDateTime,
} from "../../../components/admin/ui";

export default function AuditPage() {
  const [entries, setEntries] = useState<AuditEntry[]>([]);
  const [total, setTotal] = useState(0);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);

  const load = async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.audit({ q: query || undefined, page: 1, pageSize: 100 });
      setEntries(res.items);
      setTotal(res.total);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load the audit log");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const runSearch = () => load(q);

  const exportCsv = async () => {
    setExporting(true);
    setError(null);
    try {
      await downloadAdminCsv("/admin/audit/export.csv", `kalasetu-audit-${new Date().toISOString().slice(0, 10)}.csv`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Export failed");
    } finally {
      setExporting(false);
    }
  };

  return (
    <>
      <PageHeader
        title="System Audit Logs"
        subtitle="Every admin and ops change, newest first. The log is append-only."
        actions={
          <button className="btn-secondary" disabled={exporting} onClick={exportCsv}>
            <Download size={16} /> Export CSV
          </button>
        }
      />

      <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.25rem" }}>
        <div className="admin-search">
          <Search size={16} className="admin-search-icon" />
          <input
            type="text"
            placeholder="Search by actor, action, area or summary…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && runSearch()}
          />
        </div>
        <button className="btn-secondary" onClick={runSearch}>Search</button>
      </div>

      {error ? <ErrorBanner message={error} onRetry={() => load(q)} /> : null}
      {loading ? <Spinner /> : null}

      <Card title={`Audit log (${total})`}>
        {!loading && entries.length === 0 ? <EmptyState message="No audit entries." /> : null}
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>When</th>
                <th>Actor</th>
                <th>Action</th>
                <th>Area</th>
                <th>Summary</th>
                <th>IP</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e.id}>
                  <td style={{ color: "var(--kk-muted)", whiteSpace: "nowrap" }}>{formatDateTime(e.at)}</td>
                  <td style={{ fontWeight: 600, color: "var(--kk-maroon)" }}>
                    {e.actorName}
                    {e.actorRole ? <span style={{ color: "var(--kk-muted)", fontSize: "0.75rem" }}> ({e.actorRole})</span> : null}
                  </td>
                  <td style={{ fontSize: "0.85rem" }}>{e.action}</td>
                  <td style={{ fontSize: "0.85rem", color: "var(--kk-muted)" }}>{e.area}</td>
                  <td style={{ fontSize: "0.85rem" }}>{e.summary}</td>
                  <td style={{ fontSize: "0.8rem", color: "var(--kk-muted)" }}>{e.ip || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

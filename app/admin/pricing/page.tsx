"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, AlertTriangle, Pencil, XCircle } from "lucide-react";
import {
  adminApi,
  resolveMediaUrl,
  type Artwork,
  type ArtworkStatus,
} from "../../../lib/adminApi";
import { useAdmin } from "../../../components/admin/AdminAuth";
import {
  PageHeader,
  Card,
  Spinner,
  ErrorBanner,
  EmptyState,
  StatusBadge,
  formatINR,
  formatDate,
} from "../../../components/admin/ui";

const TABS: { key: ArtworkStatus | "all"; label: string }[] = [
  { key: "pending_review", label: "Pending review" },
  { key: "live", label: "Live" },
  { key: "edit_required", label: "Edits needed" },
  { key: "all", label: "All" },
];

function promptText(title: string): string | null {
  const v = typeof window !== "undefined" ? window.prompt(title) : null;
  return v && v.trim() ? v.trim() : null;
}

export default function ArtworkPricingPage() {
  const { can } = useAdmin();
  const [tab, setTab] = useState<ArtworkStatus | "all">("pending_review");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const [items, setItems] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async (currentTab: ArtworkStatus | "all") => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.artworks({
        status: currentTab === "all" ? undefined : currentTab,
        page: 1,
        pageSize: 100,
      });
      setItems(res.items);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load artworks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(tab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, tick]);

  const switchTab = (t: ArtworkStatus | "all") => {
    setTab(t);
  };

  const act = async (fn: () => Promise<unknown>) => {
    setBusy("working");
    setError(null);
    try {
      await fn();
      await load(tab);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Action failed");
    } finally {
      setBusy(null);
    }
  };

  const canReview = can("artworks.review");

  return (
    <>
      <PageHeader
        title="Artwork Pricing & Review"
        subtitle="Validate prices and approve artworks before they reach the marketplace."
        actions={
          <button className="btn-secondary" onClick={() => setTick(tick + 1)}>
            Refresh
          </button>
        }
      />

      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
        {TABS.map((t) => (
          <button
            key={t.key}
            className={tab === t.key ? "btn-primary" : "btn-secondary"}
            style={{ padding: "0.4rem 0.9rem", fontSize: "0.85rem" }}
            onClick={() => switchTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {error ? <ErrorBanner message={error} onRetry={() => load(tab)} /> : null}
      {loading ? <Spinner /> : null}

      <Card title="Artworks">
        {!loading && items.length === 0 ? <EmptyState message="No artworks in this view." /> : null}
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Artwork</th>
                <th>Artist</th>
                <th>Art form</th>
                <th>Size</th>
                <th>Price</th>
                <th>Sanity</th>
                <th>Status</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((a) => {
                const photo = a.photos.find((p) => p.role === "front")?.url ?? a.photos[0]?.url;
                const flagged = a.priceSanity?.flag === "check_price";
                return (
                  <tr key={a.id}>
                    <td>
                      <div className="avatar-cell">
                        {photo ? (
                          <img src={resolveMediaUrl(photo)} alt={a.title} className="artwork-thumb" />
                        ) : (
                          <div className="artwork-thumb" />
                        )}
                        <div>
                          <div style={{ fontWeight: 600, color: "var(--kk-maroon)" }}>{a.title}</div>
                          <div style={{ fontSize: "0.75rem", color: "var(--kk-muted)" }}>{a.code}</div>
                        </div>
                      </div>
                    </td>
                    <td>{a.artistName}</td>
                    <td>{a.artForm || "—"}</td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      {a.widthIn && a.heightIn ? `${a.widthIn}×${a.heightIn} in` : "—"}
                    </td>
                    <td style={{ fontWeight: 700, whiteSpace: "nowrap" }}>
                      {a.price != null ? formatINR(a.price) : "—"}
                    </td>
                    <td>
                      {flagged ? (
                        <span title={a.priceSanity?.message} style={{ display: "inline-flex", alignItems: "center", gap: 4, color: "var(--kk-rose-ink)", fontWeight: 600, fontSize: "0.82rem" }}>
                          <AlertTriangle size={14} /> Check
                        </span>
                      ) : (
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: "var(--kk-forest-deep)", fontWeight: 600, fontSize: "0.82rem" }}>
                          <CheckCircle2 size={14} /> Sane
                        </span>
                      )}
                    </td>
                    <td><StatusBadge status={a.status} /></td>
                    <td style={{ textAlign: "right" }}>
                      <div style={{ display: "flex", gap: 6, justifyContent: "flex-end", flexWrap: "wrap" }}>
                        {(a.status === "pending_review" || a.status === "edit_required") && canReview ? (
                          <>
                            <button className="btn-approve" style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }} disabled={busy !== null} onClick={() => act(() => adminApi.approveArtwork(a.id))}>
                              Approve
                            </button>
                            <button className="btn-secondary" style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }} disabled={busy !== null} onClick={() => {
                              const n = promptText("What needs to change?");
                              if (n) act(() => adminApi.requestEditArtwork(a.id, n));
                            }}>
                              <Pencil size={13} /> Edit
                            </button>
                            <button className="btn-decline" style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }} disabled={busy !== null} onClick={() => {
                              const n = promptText("Reason for rejecting?");
                              if (n) act(() => adminApi.rejectArtwork(a.id, n));
                            }}>
                              <XCircle size={13} /> Reject
                            </button>
                          </>
                        ) : a.status === "live" && canReview ? (
                          <button className="btn-secondary" style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }} disabled={busy !== null} onClick={() => {
                            const n = promptText("Why unpublish?");
                            if (n) act(() => adminApi.unpublishArtwork(a.id, n));
                          }}>
                            Unpublish
                          </button>
                        ) : (
                          <span style={{ color: "var(--kk-muted)", fontSize: "0.8rem" }}>{formatDate(a.updatedAt)}</span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

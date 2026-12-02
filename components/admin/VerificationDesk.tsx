"use client";

import { useEffect, useState, type CSSProperties } from "react";
import {
  adminApi,
  resolveMediaUrl,
  type VerificationCheck,
  type VerificationDesk,
  type VerificationQueueItem,
} from "../../lib/adminApi";
import { useAdmin } from "./AdminAuth";
import { Spinner, ErrorBanner, EmptyState, StatusBadge } from "./ui";

const STATUS_LABEL: Record<string, string> = {
  pending: "To do",
  uploaded: "Uploaded",
  submitted: "In review",
  verified: "Done",
  rejected: "Send again",
};

const STATUS_COLOR: Record<string, string> = {
  pending: "#6a5446",
  uploaded: "#254b63",
  submitted: "#254b63",
  verified: "#154d35",
  rejected: "#8a2412",
};

const CHECK_ORDER = ["id_proof", "bank", "art_sample", "address_proof", "video_call"];

function promptText(title: string, fallback = ""): string | null {
  const v = typeof window !== "undefined" ? window.prompt(title, fallback) : null;
  return v && v.trim() ? v.trim() : null;
}

export default function VerificationDesk() {
  const { admin } = useAdmin();
  const [queue, setQueue] = useState<VerificationQueueItem[]>([]);
  const [desk, setDesk] = useState<VerificationDesk | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadQueue = async () => {
    setError(null);
    setLoading(true);
    try {
      setQueue(await adminApi.queue());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load the queue");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQueue();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openArtist = async (id: string) => {
    setError(null);
    setLoading(true);
    try {
      setDesk(await adminApi.desk(id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not open the artist");
    } finally {
      setLoading(false);
    }
  };

  const run = async (fn: () => Promise<VerificationDesk>) => {
    setBusy(true);
    setError(null);
    try {
      const d = await fn();
      setDesk(d);
      setQueue(await adminApi.queue());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Action failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <header className="admin-header">
        <div className="admin-header-title">
          <h1>Pending Artist Approvals ({queue.length})</h1>
          <p>
            Signed in as {admin?.name} · Review each document, then verify or send a section back.
          </p>
        </div>
        <div className="admin-header-actions" style={{ gap: 8 }}>
          <button className="btn-secondary" onClick={loadQueue} disabled={loading}>
            Refresh
          </button>
        </div>
      </header>

      {error ? <ErrorBanner message={error} onRetry={loadQueue} /> : null}

      <div style={{ display: "grid", gridTemplateColumns: "minmax(240px, 300px) 1fr", gap: 16, alignItems: "start" }}>
        <div style={{ display: "grid", gap: 8 }}>
          {loading ? <Spinner label="Loading queue…" /> : null}
          {!loading && queue.length === 0 ? <EmptyState message="No artists are waiting for review." /> : null}
          {queue.map((a) => (
            <button
              key={a.artistId}
              onClick={() => openArtist(a.artistId)}
              style={{
                textAlign: "left",
                background: desk?.artist?.id === a.artistId || desk?.artist?.slug === a.artistId ? "#fdf1e6" : "var(--kk-paper)",
                border: "1px solid var(--kk-line)",
                borderRadius: 12,
                padding: 12,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              <div style={{ fontWeight: 700, color: "var(--kk-maroon)" }}>{a.name}</div>
              <div style={{ color: "var(--kk-muted)", fontSize: 13 }}>
                {a.artForm || "Artist"} · {a.place || "—"}
              </div>
              <div style={{ fontSize: 12, color: STATUS_COLOR[a.status] ?? "#666", marginTop: 4 }}>
                {a.checksDone}/5 verified · {a.waitingDays} day{a.waitingDays === 1 ? "" : "s"}
              </div>
            </button>
          ))}
        </div>

        <div style={{ background: "var(--kk-paper)", border: "1px solid var(--kk-line)", borderRadius: 14, padding: 16 }}>
          {!desk ? (
            <p style={{ color: "var(--kk-muted)" }}>Select an artist to review their verification.</p>
          ) : (
            <ArtistDesk desk={desk} busy={busy} onAction={(fn) => run(fn)} />
          )}
        </div>
      </div>
    </>
  );
}

function ArtistDesk({
  desk,
  busy,
  onAction,
}: {
  desk: VerificationDesk;
  busy: boolean;
  onAction: (fn: () => Promise<VerificationDesk>) => void;
}) {
  const { artist, verification } = desk;
  const ordered = [...desk.checks].sort((a, b) => CHECK_ORDER.indexOf(a.key) - CHECK_ORDER.indexOf(b.key));

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        {artist.avatarUrl ? (
          <img src={resolveMediaUrl(artist.avatarUrl)} alt={artist.name} style={{ width: 48, height: 48, borderRadius: 24, objectFit: "cover" }} />
        ) : null}
        <div style={{ flex: 1 }}>
          <h2 style={{ margin: 0, color: "var(--kk-maroon)", fontFamily: "var(--kk-serif)" }}>{artist.name}</h2>
          <div style={{ color: "var(--kk-muted)", fontSize: 13 }}>
            {[artist.artForm, artist.artFormStyle].filter(Boolean).join(", ") || "Artist"}
            {" · "}
            {desk.phoneMasked}
          </div>
        </div>
        <StatusBadge status={verification.status} />
        {verification.underReview ? <span style={{ fontSize: 12, color: "var(--kk-amber-ink)" }}>· locked</span> : null}
      </div>

      {verification.rejectReason ? <p style={{ margin: 0, color: "var(--kk-rose-ink)" }}>Rejected: {verification.rejectReason}</p> : null}
      {verification.infoRequest ? <p style={{ margin: 0, color: "var(--kk-amber-ink)" }}>Asked: {verification.infoRequest}</p> : null}

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {verification.underReview ? (
          <button className="btn-secondary" disabled={busy} onClick={() => onAction(() => adminApi.unlock(desk.artist.id!))}>
            Unlock editing
          </button>
        ) : (
          <button className="btn-secondary" disabled={busy} onClick={() => onAction(() => adminApi.lock(desk.artist.id!))}>
            Start verifying (lock editing)
          </button>
        )}
        <button className="btn-approve" disabled={busy || !desk.canApprove} onClick={() => onAction(() => adminApi.approve(desk.artist.id!))}>
          Approve artist
        </button>
        <button
          className="btn-decline"
          disabled={busy}
          onClick={() => {
            const r = promptText("Reason for rejecting this artist?");
            if (r) onAction(() => adminApi.reject(desk.artist.id!, r));
          }}
        >
          Reject artist
        </button>
        <button
          className="btn-secondary"
          disabled={busy}
          onClick={() => {
            const m = promptText("What do you need from the artist?");
            if (m) onAction(() => adminApi.requestInfo(desk.artist.id!, m));
          }}
        >
          Request info
        </button>
      </div>

      <div style={{ display: "grid", gap: 10 }}>
        {ordered.map((c) => (
          <CheckRow
            key={c.key}
            check={c}
            busy={busy}
            onVerify={() => onAction(() => adminApi.decide(desk.artist.id!, c.key, "verified"))}
            onReject={() => {
              const n = promptText("Note for the artist (optional)");
              onAction(() => adminApi.decide(desk.artist.id!, c.key, "rejected", n));
            }}
            onInfo={() => {
              const m = promptText("What do you need for this section?");
              if (m) onAction(() => adminApi.requestInfo(desk.artist.id!, m, c.key));
            }}
          />
        ))}
      </div>
    </div>
  );
}

function CheckRow({
  check,
  busy,
  onVerify,
  onReject,
  onInfo,
}: {
  check: VerificationCheck;
  busy: boolean;
  onVerify: () => void;
  onReject: () => void;
  onInfo: () => void;
}) {
  const done = check.status === "verified";
  const bankLabel = typeof check.details?.label === "string" ? (check.details.label as string) : null;
  const slots = Array.isArray(check.details?.preferredSlots) ? (check.details.preferredSlots as string[]) : [];

  return (
    <div style={{ border: "1px solid var(--kk-line)", borderRadius: 12, padding: 12, background: "#fff" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        <strong style={{ flex: 1, color: "var(--kk-ink)" }}>{check.label}</strong>
        <span
          style={{
            ...badgeStyle,
            background: STATUS_COLOR[check.status] ? `${STATUS_COLOR[check.status]}22` : "#eee",
            color: STATUS_COLOR[check.status] ?? "#666",
          }}
        >
          {STATUS_LABEL[check.status] ?? check.status}
        </span>
      </div>

      {bankLabel ? <div style={{ fontSize: 13, marginTop: 4 }}>Paying to: {bankLabel}</div> : null}
      {slots.length ? (
        <div style={{ fontSize: 13, marginTop: 4 }}>
          Video call: {slots.map((s) => new Date(s).toLocaleString()).join(", ")}
        </div>
      ) : null}
      {check.note ? <div style={{ fontSize: 13, marginTop: 4, color: "var(--kk-amber-ink)" }}>Note: {check.note}</div> : null}

      {check.documents.length ? (
        <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
          {check.documents.map((d, i) => (
            <a key={`${d.url}${i}`} href={resolveMediaUrl(d.url)} target="_blank" rel="noreferrer">
              <img
                src={resolveMediaUrl(d.url)}
                alt={d.name || check.label}
                style={{ width: 72, height: 72, objectFit: "cover", borderRadius: 8, border: "1px solid var(--kk-line)" }}
              />
            </a>
          ))}
        </div>
      ) : (
        <div style={{ fontSize: 13, marginTop: 6, color: "var(--kk-muted)" }}>No document uploaded.</div>
      )}

      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        {!done ? (
          <button className="btn-approve" disabled={busy} onClick={onVerify}>
            Verify
          </button>
        ) : null}
        {!done ? (
          <button className="btn-decline" disabled={busy} onClick={onReject}>
            Reject
          </button>
        ) : null}
        {!done ? (
          <button className="btn-secondary" disabled={busy} onClick={onInfo}>
            Request info
          </button>
        ) : null}
      </div>
    </div>
  );
}

const badgeStyle: CSSProperties = {
  padding: "3px 10px",
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 700,
};

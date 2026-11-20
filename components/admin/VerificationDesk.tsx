"use client";

import { useState, type CSSProperties } from "react";
import {
  adminApi,
  setAdminToken,
  type CheckStatus,
  type VerificationCheck,
  type VerificationDesk,
  type VerificationQueueItem,
} from "../../lib/adminApi";

const STATUS_LABEL: Record<string, string> = {
  pending: "To do",
  uploaded: "Uploaded",
  submitted: "In review",
  verified: "Done",
  rejected: "Send again",
};

const STATUS_COLOR: Record<string, string> = {
  pending: "#8a6d3b",
  uploaded: "#1f7a8c",
  submitted: "#1f7a8c",
  verified: "#2e7d32",
  rejected: "#c0392b",
};

const CHECK_ORDER = ["id_proof", "bank", "art_sample", "address_proof", "video_call"];

function promptText(title: string, fallback = ""): string | null {
  const v = typeof window !== "undefined" ? window.prompt(title, fallback) : null;
  return v && v.trim() ? v.trim() : null;
}

export default function VerificationDesk() {
  const [token, setToken] = useState<string | null>(null);
  const [adminName, setAdminName] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [queue, setQueue] = useState<VerificationQueueItem[]>([]);
  const [desk, setDesk] = useState<VerificationDesk | null>(null);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async () => {
    setError(null);
    setLoading(true);
    try {
      const r = await adminApi.login(email.trim(), password);
      setAdminToken(r.accessToken);
      setToken(r.accessToken);
      setAdminName(r.admin.name);
      await loadQueue();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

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

  const refreshDesk = async (artistId: string) => {
    try {
      setDesk(await adminApi.desk(artistId));
      setQueue(await adminApi.queue());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Action failed");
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

  const logout = () => {
    adminApi.logout();
    setAdminToken(null);
    setToken(null);
    setAdminName(null);
    setQueue([]);
    setDesk(null);
  };

  if (!token) {
    return (
      <div style={{ maxWidth: 420, margin: "0 auto" }}>
        <header className="admin-header">
          <div className="admin-header-title">
            <h1>Verification Desk</h1>
            <p>Sign in with an admin account to review artist applications.</p>
          </div>
        </header>
        <div style={{ display: "grid", gap: 12, background: "#fff", padding: 20, borderRadius: 12, border: "1px solid #eee" }}>
          <label style={{ display: "grid", gap: 6, fontSize: 14 }}>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
              placeholder="name@kalasetuco.com"
            />
          </label>
          <label style={{ display: "grid", gap: 6, fontSize: 14 }}>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && login()}
              style={inputStyle}
              placeholder="••••••••"
            />
          </label>
          {error ? <p style={{ color: "#c0392b", margin: 0 }}>{error}</p> : null}
          <button className="btn-approve" onClick={login} disabled={loading || !email || !password}>
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <header className="admin-header">
        <div className="admin-header-title">
          <h1>Pending Artist Approvals ({queue.length})</h1>
          <p>
            Signed in as {adminName} · Review documents, then verify or reject each section.
          </p>
        </div>
        <div className="admin-header-actions" style={{ gap: 8 }}>
          <button className="btn-secondary" onClick={loadQueue} disabled={loading}>
            Refresh
          </button>
          <button className="btn-decline" onClick={logout}>
            Log out
          </button>
        </div>
      </header>

      {error ? (
        <p style={{ color: "#c0392b", margin: "0 0 1rem" }}>{error}</p>
      ) : null}

      <div style={{ display: "grid", gridTemplateColumns: "minmax(240px, 300px) 1fr", gap: 16, alignItems: "start" }}>
        <div style={{ display: "grid", gap: 8 }}>
          {queue.length === 0 && !loading ? (
            <p style={{ color: "var(--text-muted)" }}>No artists are waiting for review.</p>
          ) : null}
          {queue.map((a) => (
            <button
              key={a.artistId}
              onClick={() => openArtist(a.artistId)}
              style={{
                textAlign: "left",
                background: desk?.artist?.id === a.artistId || desk?.artist?.slug === a.artistId ? "#fdefe6" : "#fff",
                border: "1px solid #eee",
                borderRadius: 10,
                padding: 12,
                cursor: "pointer",
              }}
            >
              <div style={{ fontWeight: 700 }}>{a.name}</div>
              <div style={{ color: "var(--text-muted)", fontSize: 13 }}>
                {a.artForm || "Artist"} · {a.place || "—"}
              </div>
              <div style={{ fontSize: 12, color: STATUS_COLOR[a.status] ?? "#666", marginTop: 4 }}>
                {a.checksDone}/5 verified · {a.waitingDays} day{a.waitingDays === 1 ? "" : "s"}
              </div>
            </button>
          ))}
        </div>

        <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 16 }}>
          {!desk ? (
            <p style={{ color: "var(--text-muted)" }}>Select an artist to review their verification.</p>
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
        {artist.avatarUrl ? <img src={artist.avatarUrl} alt={artist.name} style={{ width: 48, height: 48, borderRadius: 24, objectFit: "cover" }} /> : null}
        <div style={{ flex: 1 }}>
          <h2 style={{ margin: 0 }}>{artist.name}</h2>
          <div style={{ color: "var(--text-muted)", fontSize: 13 }}>
            {[artist.artForm, artist.artFormStyle].filter(Boolean).join(", ") || "Artist"}
            {" · "}
            {desk.phoneMasked}
          </div>
        </div>
        <span style={{ ...badgeStyle, background: "#eef2ff", color: "#3730a3" }}>
          {verification.status}
          {verification.underReview ? " · locked" : ""}
        </span>
      </div>

      {verification.rejectReason ? <p style={{ margin: 0, color: "#c0392b" }}>Rejected: {verification.rejectReason}</p> : null}
      {verification.infoRequest ? <p style={{ margin: 0, color: "#8a6d3b" }}>Asked: {verification.infoRequest}</p> : null}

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
        <button
          className="btn-approve"
          disabled={busy || !desk.canApprove}
          onClick={() => onAction(() => adminApi.approve(desk.artist.id!))}
        >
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
    <div style={{ border: "1px solid #eee", borderRadius: 10, padding: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        <strong style={{ flex: 1 }}>{check.label}</strong>
        <span style={{ ...badgeStyle, background: STATUS_COLOR[check.status] ? `${STATUS_COLOR[check.status]}22` : "#eee", color: STATUS_COLOR[check.status] ?? "#666" }}>
          {STATUS_LABEL[check.status] ?? check.status}
        </span>
      </div>

      {bankLabel ? <div style={{ fontSize: 13, marginTop: 4 }}>Paying to: {bankLabel}</div> : null}
      {slots.length ? (
        <div style={{ fontSize: 13, marginTop: 4 }}>
          Video call: {slots.map((s) => new Date(s).toLocaleString()).join(", ")}
        </div>
      ) : null}
      {check.note ? <div style={{ fontSize: 13, marginTop: 4, color: "#8a6d3b" }}>Note: {check.note}</div> : null}

      {check.documents.length ? (
        <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
          {check.documents.map((d, i) => (
            <a key={`${d.url}${i}`} href={d.url} target="_blank" rel="noreferrer">
              <img
                src={d.url}
                alt={d.name || check.label}
                style={{ width: 72, height: 72, objectFit: "cover", borderRadius: 8, border: "1px solid #eee" }}
              />
            </a>
          ))}
        </div>
      ) : (
        <div style={{ fontSize: 13, marginTop: 6, color: "var(--text-muted)" }}>No document uploaded.</div>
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

const inputStyle: CSSProperties = {
  padding: "10px 12px",
  border: "1px solid #ddd",
  borderRadius: 8,
  fontSize: 15,
};

const badgeStyle: CSSProperties = {
  padding: "3px 10px",
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 700,
};

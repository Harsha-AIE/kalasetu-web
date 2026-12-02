"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Loader2, AlertTriangle, Inbox } from "lucide-react";

// ---------------------------------------------------------------------------
// Formatters (consistent with the consumer/artist apps: integer rupees, IST dates)
// ---------------------------------------------------------------------------

export function formatINR(n: number | null | undefined): string {
  if (n === null || n === undefined || Number.isNaN(n)) return "₹0";
  return `₹${n.toLocaleString("en-IN")}`;
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

// ---------------------------------------------------------------------------
// Data hook: loads a promise, tracks loading/error, supports manual reload.
// ---------------------------------------------------------------------------

export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  reload: () => void;
  setData: (next: T | null) => void;
}

export function useAsync<T>(fn: () => Promise<T>, deps: unknown[] = []): AsyncState<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const fnRef = useRef(fn);
  fnRef.current = fn;

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fnRef
      .current()
      .then((d) => {
        if (!cancelled) setData(d);
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : "Something went wrong");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  const reload = useCallback(() => setTick((t) => t + 1), []);
  return { data, loading, error, reload, setData };
}

// ---------------------------------------------------------------------------
// Layout primitives
// ---------------------------------------------------------------------------

export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="admin-header">
      <div className="admin-header-title">
        <h1>{title}</h1>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>
      {actions ? <div className="admin-header-actions">{actions}</div> : null}
    </header>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  tone = "gold",
}: {
  label: string;
  value: string;
  hint?: string | null;
  icon?: ReactNode;
  tone?: "gold" | "terracotta" | "forest" | "maroon" | "sky" | "amber" | "rose";
}) {
  return (
    <div className="stat-card">
      <div className="stat-info">
        <h3>{label}</h3>
        <div className="value">{value}</div>
        {hint ? <div className="trend">{hint}</div> : null}
      </div>
      {icon ? <div className={`stat-icon stat-icon-${tone}`}>{icon}</div> : null}
    </div>
  );
}

export function Card({
  title,
  actions,
  children,
  className = "",
}: {
  title?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`admin-table-card ${className}`}>
      {title || actions ? (
        <div className="admin-table-header">
          {title ? <h2>{title}</h2> : <span />}
          {actions ? <div className="admin-table-actions">{actions}</div> : null}
        </div>
      ) : null}
      {children}
    </div>
  );
}

export function Spinner({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="admin-state">
      <Loader2 size={22} className="spin" />
      <span>{label}</span>
    </div>
  );
}

export function ErrorBanner({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="admin-state admin-state-error">
      <AlertTriangle size={20} />
      <span>{message}</span>
      {onRetry ? (
        <button className="btn-secondary" onClick={onRetry}>
          Retry
        </button>
      ) : null}
    </div>
  );
}

export function EmptyState({ message = "Nothing here yet." }: { message?: string }) {
  return (
    <div className="admin-state">
      <Inbox size={22} />
      <span>{message}</span>
    </div>
  );
}

const TONE_CLASS: Record<string, string> = {
  delivered: "status-delivered",
  live: "status-delivered",
  completed: "status-delivered",
  verified: "status-delivered",
  paid: "status-delivered",
  approved: "status-delivered",
  resolved: "status-delivered",
  active: "status-delivered",
  visible: "status-delivered",
  available: "status-delivered",
  released: "status-delivered",
  sane: "status-delivered",
  pending: "status-pending",
  in_progress: "status-pending",
  placed: "status-pending",
  pickup_scheduled: "status-pending",
  submitted: "status-pending",
  uploaded: "status-pending",
  requested: "status-pending",
  on_hold: "status-pending",
  normal: "status-pending",
  replied: "status-pending",
  processing: "status-processing",
  in_transit: "status-processing",
  out_for_delivery: "status-processing",
  low: "status-processing",
  info_requested: "status-processing",
  cancelled: "status-cancelled",
  rejected: "status-cancelled",
  closed: "status-ended",
  disabled: "status-ended",
  ended: "status-ended",
  sold: "status-ended",
  edit_required: "status-flagged",
  damage_claim: "status-flagged",
  check_price: "status-flagged",
  frozen: "status-flagged",
  urgent: "status-flagged",
  hidden: "status-flagged",
  draft: "status-ended",
  not_started: "status-ended",
};

const TONE_LABEL: Record<string, string> = {
  placed: "Placed",
  pickup_scheduled: "Awaiting pickup",
  ready_for_pickup: "Ready for pickup",
  in_transit: "In transit",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
  completed: "Completed",
  damage_claim: "Damage claim",
  cancelled: "Cancelled",
  pending: "Pending",
  pending_review: "In review",
  draft: "Draft",
  live: "Live",
  edit_required: "Edits needed",
  rejected: "Rejected",
  sold: "Sold",
  on_hold: "On hold",
  available: "Available",
  requested: "Requested",
  paid: "Paid",
  frozen: "Frozen",
  open: "Open",
  replied: "Replied",
  resolved: "Resolved",
  closed: "Closed",
  verified: "Verified",
  in_progress: "In progress",
  info_requested: "Info requested",
  not_started: "Not started",
  visible: "Visible",
  hidden: "Hidden",
};

/** Maps a raw status string to a friendly label and badge class. */
export function statusInfo(status: string | null | undefined): { label: string; className: string } {
  const s = (status || "").toLowerCase();
  return {
    label: TONE_LABEL[s] ?? (status || "—"),
    className: TONE_CLASS[s] ?? "status-processing",
  };
}

export function StatusBadge({ status }: { status: string | null | undefined }) {
  const { label, className } = statusInfo(status);
  return <span className={`status-badge ${className}`}>{label}</span>;
}

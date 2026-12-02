"use client";

import { useEffect, useState } from "react";
import { Send, MessageSquare, RefreshCw } from "lucide-react";
import {
  adminApi,
  type SupportTicket,
  type TicketList,
  type Admin,
} from "../../../lib/adminApi";
import {
  PageHeader,
  Card,
  Spinner,
  ErrorBanner,
  EmptyState,
  StatusBadge,
  formatDateTime,
} from "../../../components/admin/ui";

const PRIORITY_LABEL: Record<string, string> = { urgent: "Urgent", normal: "Normal", low: "Low" };
const PRIORITY_CLASS: Record<string, string> = { urgent: "priority-high", normal: "priority-normal", low: "priority-low" };

export default function SupportPage() {
  const [tick, setTick] = useState(0);
  const [list, setList] = useState<TicketList | null>(null);
  const [filter, setFilter] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [open, setOpen] = useState<SupportTicket | null>(null);
  const [openLoading, setOpenLoading] = useState(false);
  const [reply, setReply] = useState("");
  const [assignees, setAssignees] = useState<Admin[]>([]);
  const [busy, setBusy] = useState(false);

  const loadList = async () => {
    setLoading(true);
    setError(null);
    try {
      const l = await adminApi.tickets({ status: filter || undefined, page: 1, pageSize: 100 });
      setList(l);
      const a = await adminApi.assignableAdmins();
      setAssignees(a);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load tickets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick, filter]);

  const openTicket = async (idOrCode: string) => {
    setOpenLoading(true);
    setError(null);
    try {
      setOpen(await adminApi.ticket(idOrCode));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not open the ticket");
    } finally {
      setOpenLoading(false);
    }
  };

  const act = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    setError(null);
    try {
      await fn();
      await loadList();
      if (open) setOpen(await adminApi.ticket(open.id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Action failed");
    } finally {
      setBusy(false);
    }
  };

  const chips: { key: string; label: string; count: number }[] = list
    ? [
        { key: "", label: "All open", count: list.counts.open },
        { key: "urgent", label: "Urgent", count: list.counts.urgent },
        { key: "damage", label: "Damage", count: list.counts.damage },
        { key: "pickup_delay", label: "Pickup delay", count: list.counts.pickup_delay },
        { key: "payout", label: "Payout", count: list.counts.payout },
      ]
    : [];

  return (
    <>
      <PageHeader
        title="Support Center"
        subtitle="Buyer and artist tickets, answered as KalaSetu support."
        actions={
          <button className="btn-secondary" onClick={() => setTick((t) => t + 1)}>
            <RefreshCw size={16} /> Refresh
          </button>
        }
      />

      {error ? <ErrorBanner message={error} onRetry={() => setTick((t) => t + 1)} /> : null}

      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
        {chips.map((c) => (
          <button
            key={c.key || "all"}
            className={filter === c.key ? "btn-primary" : "btn-secondary"}
            style={{ padding: "0.4rem 0.9rem", fontSize: "0.85rem" }}
            onClick={() => setFilter(c.key)}
          >
            {c.label} ({c.count})
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: open ? "1fr 1fr" : "1fr", gap: "1.25rem", alignItems: "start" }}>
        <Card title="Tickets">
          {loading ? <Spinner /> : null}
          {!loading && list && list.items.length === 0 ? <EmptyState message="No tickets in this view." /> : null}
          {list && list.items.length > 0 ? (
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Ticket</th>
                    <th>Requester</th>
                    <th>Category</th>
                    <th>Priority</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {list.items.map((t) => (
                    <tr key={t.id} onClick={() => openTicket(t.id)} style={{ cursor: "pointer" }}>
                      <td style={{ color: "var(--kk-terracotta-deep)", fontWeight: 700 }}>{t.code}</td>
                      <td style={{ fontWeight: 600 }}>{t.requesterName}</td>
                      <td style={{ color: "var(--kk-muted)", fontSize: "0.85rem" }}>{t.category.replace(/_/g, " ")}</td>
                      <td><span className={`priority-badge ${PRIORITY_CLASS[t.priority] ?? "priority-normal"}`}>{PRIORITY_LABEL[t.priority] ?? t.priority}</span></td>
                      <td><StatusBadge status={t.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </Card>

        {open ? (
          <Card title={`${open.code} · ${open.subject}`}>
            {openLoading ? <Spinner /> : <TicketDetail ticket={open} assignees={assignees} busy={busy} reply={reply} setReply={setReply} onReply={(internal) => act(() => adminApi.replyTicket(open.id, reply, internal).then(() => setReply("")))} onStatus={(status) => act(() => adminApi.updateTicket(open.id, { status }))} onAssign={(id) => act(() => adminApi.updateTicket(open.id, { assignedToId: id }))} />}
          </Card>
        ) : null}
      </div>
    </>
  );
}

function TicketDetail({
  ticket,
  assignees,
  busy,
  reply,
  setReply,
  onReply,
  onStatus,
  onAssign,
}: {
  ticket: SupportTicket;
  assignees: Admin[];
  busy: boolean;
  reply: string;
  setReply: (v: string) => void;
  onReply: (internal: boolean) => void;
  onStatus: (status: string) => void;
  onAssign: (id: string) => void;
}) {
  const messages = [...(ticket.messages || [])].sort((a, b) => (a.at < b.at ? -1 : 1));
  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      <div className="kv">
        <dt>Requester</dt>
        <dd>{ticket.requesterName} ({ticket.requesterType})</dd>
        <dt>Category</dt>
        <dd>{ticket.category.replace(/_/g, " ")}</dd>
        {ticket.orderCode ? (<><dt>Order</dt><dd>{ticket.orderCode}</dd></>) : null}
        <dt>Opened</dt>
        <dd>{formatDateTime(ticket.createdAt)}</dd>
      </div>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <select defaultValue={ticket.status} onChange={(e) => onStatus(e.target.value)} style={{ padding: "0.45rem", borderRadius: 8, border: "1px solid var(--kk-line)" }}>
          <option value="open">Open</option>
          <option value="replied">Replied</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>
        <select defaultValue={ticket.assignedToId ?? ""} onChange={(e) => onAssign(e.target.value)} style={{ padding: "0.45rem", borderRadius: 8, border: "1px solid var(--kk-line)" }}>
          <option value="">Unassigned</option>
          {assignees.map((a) => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
      </div>

      <div style={{ display: "grid", gap: 10 }}>
        {messages.length === 0 ? <EmptyState message="No messages yet." /> : null}
        {messages.map((m) => (
          <div
            key={m.id}
            style={{
              padding: "0.7rem 0.9rem",
              borderRadius: 12,
              background: m.internal ? "var(--kk-amber-tint)" : m.authorType === "support" ? "var(--kk-forest-tint)" : "var(--kk-cream-deep)",
              fontSize: "0.9rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 4 }}>
              <b style={{ color: "var(--kk-maroon)" }}>{m.authorName}</b>
              <span style={{ color: "var(--kk-muted)", fontSize: "0.75rem" }}>{formatDateTime(m.at)}{m.internal ? " · internal" : ""}</span>
            </div>
            <div style={{ whiteSpace: "pre-wrap" }}>{m.body}</div>
          </div>
        ))}
      </div>

      <div className="field">
        <label>Reply as KalaSetu support</label>
        <textarea rows={3} value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Write a reply…" />
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button className="btn-primary" disabled={busy || !reply.trim()} onClick={() => onReply(false)}>
          <Send size={15} /> Send reply
        </button>
        <button className="btn-secondary" disabled={busy || !reply.trim()} onClick={() => onReply(true)}>
          <MessageSquare size={15} /> Add internal note
        </button>
      </div>
    </div>
  );
}

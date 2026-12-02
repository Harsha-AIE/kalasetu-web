"use client";

import { useEffect, useState } from "react";
import { Plus, KeyRound, ShieldAlert } from "lucide-react";
import { adminApi, type Admin, type RolesMatrix, type AdminRole } from "../../../lib/adminApi";
import { useAdmin } from "../../../components/admin/AdminAuth";
import {
  PageHeader,
  Card,
  Spinner,
  ErrorBanner,
  EmptyState,
  StatusBadge,
  formatDate,
} from "../../../components/admin/ui";

const ROLES: AdminRole[] = ["super", "support", "sales", "marketing", "operations"];

function promptText(title: string): string | null {
  const v = typeof window !== "undefined" ? window.prompt(title) : null;
  return v && v.trim() ? v.trim() : null;
}

export default function RolesPage() {
  const { admin: me, can } = useAdmin();
  const [tick, setTick] = useState(0);
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [matrix, setMatrix] = useState<RolesMatrix | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [showInvite, setShowInvite] = useState(false);
  const [invite, setInvite] = useState({ name: "", email: "", role: "support" as AdminRole, password: "" });

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [a, m] = await Promise.all([adminApi.admins(), adminApi.roles()]);
      setAdmins(a);
      setMatrix(m);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load admins");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick]);

  const act = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    setError(null);
    try {
      await fn();
      setTick((t) => t + 1);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Action failed");
    } finally {
      setBusy(false);
    }
  };

  const canManage = can("admins.manage");

  return (
    <>
      <PageHeader
        title="Roles & Permissions"
        subtitle="Team accounts, roles and the permission matrix."
        actions={
          canManage ? (
            <button className="btn-primary" onClick={() => setShowInvite(true)}>
              <Plus size={16} /> Invite admin
            </button>
          ) : null
        }
      />

      {error ? <ErrorBanner message={error} onRetry={() => setTick((t) => t + 1)} /> : null}
      {loading ? <Spinner /> : null}

      <Card title="Team members">
        {admins.length === 0 ? <EmptyState message="No admins." /> : null}
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last login</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {admins.map((a) => (
                <tr key={a.id}>
                  <td style={{ fontWeight: 600, color: "var(--kk-maroon)" }}>
                    {a.name}
                    {me?.id === a.id ? <span style={{ color: "var(--kk-muted)", fontSize: "0.75rem" }}> (you)</span> : null}
                  </td>
                  <td style={{ color: "var(--kk-muted)" }}>{a.email}</td>
                  <td>
                    {canManage ? (
                      <select
                        value={a.role}
                        disabled={busy || me?.id === a.id}
                        onChange={(e) => act(() => adminApi.updateAdmin(a.id, { role: e.target.value as AdminRole }))}
                        style={{ padding: "0.35rem", borderRadius: 8, border: "1px solid var(--kk-line)" }}
                      >
                        {ROLES.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    ) : (
                      <span>{a.role}</span>
                    )}
                  </td>
                  <td><StatusBadge status={a.status} /></td>
                  <td style={{ color: "var(--kk-muted)" }}>{formatDate(a.lastLoginAt)}</td>
                  <td style={{ textAlign: "right" }}>
                    {canManage ? (
                      <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
                        {a.status === "active" ? (
                          <button className="btn-decline" style={{ padding: "0.35rem 0.7rem", fontSize: "0.78rem" }} disabled={busy || me?.id === a.id} onClick={() => act(() => adminApi.updateAdmin(a.id, { status: "disabled" }))}>
                            Disable
                          </button>
                        ) : (
                          <button className="btn-approve" style={{ padding: "0.35rem 0.7rem", fontSize: "0.78rem" }} disabled={busy} onClick={() => act(() => adminApi.updateAdmin(a.id, { status: "active" }))}>
                            Enable
                          </button>
                        )}
                        <button className="btn-secondary" style={{ padding: "0.35rem 0.7rem", fontSize: "0.78rem" }} disabled={busy} onClick={() => {
                          const p = promptText("New password for " + a.name);
                          if (p) act(() => adminApi.resetAdminPassword(a.id, p));
                        }}>
                          <KeyRound size={13} /> Reset password
                        </button>
                      </div>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="Permission matrix">
        {matrix ? (
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Permission</th>
                  {matrix.roles.map((r) => (
                    <th key={r.role} style={{ textAlign: "center" }}>{r.role}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.allPermissions.map((perm) => (
                  <tr key={perm}>
                    <td style={{ fontWeight: 600, color: "var(--kk-maroon)" }}>{perm}</td>
                    {matrix.roles.map((r) => (
                      <td key={r.role} style={{ textAlign: "center" }}>
                        {r.permissions.includes(perm) ? (
                          <ShieldAlert size={16} color="var(--kk-forest)" />
                        ) : (
                          <span style={{ color: "var(--kk-line)" }}>—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </Card>

      {showInvite ? (
        <div className="modal-backdrop" onClick={() => setShowInvite(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Invite an admin</h3>
            <p className="modal-sub">The account is active immediately.</p>
            <div className="field">
              <label>Name</label>
              <input value={invite.name} onChange={(e) => setInvite({ ...invite, name: e.target.value })} />
            </div>
            <div className="field">
              <label>Email</label>
              <input type="email" value={invite.email} onChange={(e) => setInvite({ ...invite, email: e.target.value })} />
            </div>
            <div className="field">
              <label>Role</label>
              <select value={invite.role} onChange={(e) => setInvite({ ...invite, role: e.target.value as AdminRole })}>
                {ROLES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Password</label>
              <input type="password" value={invite.password} onChange={(e) => setInvite({ ...invite, password: e.target.value })} />
            </div>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setShowInvite(false)}>Cancel</button>
              <button className="btn-primary" disabled={busy || !invite.name.trim() || !invite.email.trim() || !invite.password} onClick={() => act(async () => { await adminApi.createAdmin(invite); setShowInvite(false); setInvite({ name: "", email: "", role: "support", password: "" }); })}>
                Invite
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

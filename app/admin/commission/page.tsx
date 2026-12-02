"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { adminApi, type PlatformSettings } from "../../../lib/adminApi";
import { useAdmin } from "../../../components/admin/AdminAuth";
import { PageHeader, Card, Spinner, ErrorBanner, formatDateTime } from "../../../components/admin/ui";

const NUMERIC_FIELDS: { key: string; label: string; hint?: string }[] = [
  { key: "commissionPercent", label: "Commission %" },
  { key: "gstPercent", label: "GST %" },
  { key: "commissionGstPercent", label: "Commission GST %" },
  { key: "payoutHoldDays", label: "Payout hold (days)" },
  { key: "damageWindowHours", label: "Damage window (hours)" },
  { key: "shippingSmall", label: "Shipping small (₹)" },
  { key: "shippingLarge", label: "Shipping large (₹)" },
  { key: "smallMaxInches", label: "Small max (inches)" },
  { key: "minPayoutAmount", label: "Min payout (₹)" },
];

const TEXT_FIELDS: { key: string; label: string }[] = [
  { key: "gstin", label: "GSTIN" },
  { key: "legalName", label: "Legal name" },
  { key: "registeredAddress", label: "Registered address" },
  { key: "supportEmail", label: "Support email" },
  { key: "supportPhone", label: "Support phone" },
];

export default function CommissionSettingsPage() {
  const { can } = useAdmin();
  const [settings, setSettings] = useState<PlatformSettings | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const s = await adminApi.settings();
      setSettings(s);
      const f: Record<string, string> = {};
      for (const nf of NUMERIC_FIELDS) f[nf.key] = String((s as unknown as Record<string, unknown>)[nf.key] ?? "");
      for (const tf of TEXT_FIELDS) f[tf.key] = String((s as unknown as Record<string, unknown>)[tf.key] ?? "");
      setForm(f);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load settings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const canManage = can("settings.manage");

  const save = async () => {
    setBusy(true);
    setError(null);
    setSaved(false);
    try {
      const patch: Record<string, unknown> = {};
      for (const nf of NUMERIC_FIELDS) {
        const v = Number(form[nf.key]);
        if (!Number.isNaN(v)) patch[nf.key] = v;
      }
      for (const tf of TEXT_FIELDS) {
        patch[tf.key] = form[tf.key] ?? "";
      }
      await adminApi.updateSettings(patch);
      setSaved(true);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save settings");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Commission & Platform Settings"
        subtitle="Business numbers are stored as platform settings and read by the buyer and artist apps."
        actions={
          canManage ? (
            <button className="btn-primary" disabled={busy} onClick={save}>
              <Save size={16} /> Save settings
            </button>
          ) : null
        }
      />

      {error ? <ErrorBanner message={error} onRetry={load} /> : null}
      {loading ? <Spinner /> : null}
      {saved ? <p style={{ color: "var(--kk-forest-deep)", fontWeight: 600, marginBottom: "1rem" }}>Saved.</p> : null}

      {settings ? (
        <>
          <Card title="Rates">
            <div className="settings-grid">
              {NUMERIC_FIELDS.slice(0, 3).map((nf) => (
                <div className="field" key={nf.key}>
                  <label>{nf.label}</label>
                  <input type="number" step="0.1" value={form[nf.key] ?? ""} disabled={!canManage} onChange={(e) => setForm({ ...form, [nf.key]: e.target.value })} />
                </div>
              ))}
            </div>
          </Card>

          <Card title="Fulfilment & payouts">
            <div className="settings-grid">
              {NUMERIC_FIELDS.slice(3).map((nf) => (
                <div className="field" key={nf.key}>
                  <label>{nf.label}</label>
                  <input type="number" step="1" value={form[nf.key] ?? ""} disabled={!canManage} onChange={(e) => setForm({ ...form, [nf.key]: e.target.value })} />
                </div>
              ))}
            </div>
          </Card>

          <Card title="Invoicing & contact">
            <div className="settings-grid">
              {TEXT_FIELDS.map((tf) => (
                <div className="field" key={tf.key}>
                  <label>{tf.label}</label>
                  <input type="text" value={form[tf.key] ?? ""} disabled={!canManage} onChange={(e) => setForm({ ...form, [tf.key]: e.target.value })} />
                </div>
              ))}
            </div>
          </Card>

          {settings.updatedAt ? (
            <p style={{ color: "var(--kk-muted)", fontSize: "0.8rem" }}>
              Last updated {formatDateTime(settings.updatedAt)}
              {settings.updatedBy ? ` by ${settings.updatedBy}` : ""}.
            </p>
          ) : null}
        </>
      ) : null}
    </>
  );
}

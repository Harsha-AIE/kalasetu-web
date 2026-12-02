"use client";

import { useEffect, useState } from "react";
import { Plus, Eye, EyeOff, Check, X } from "lucide-react";
import {
  adminApi,
  type Banner,
  type Category,
  type CategorySuggestion,
  type AdminArtistRow,
} from "../../../lib/adminApi";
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

function promptText(title: string): string | null {
  const v = typeof window !== "undefined" ? window.prompt(title) : null;
  return v && v.trim() ? v.trim() : null;
}

export default function MarketingPage() {
  const { can } = useAdmin();
  const [tick, setTick] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [showBannerForm, setShowBannerForm] = useState(false);

  const [banners, setBanners] = useState<Banner[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [suggestions, setSuggestions] = useState<CategorySuggestion[]>([]);
  const [featured, setFeatured] = useState<AdminArtistRow[]>([]);
  const [loading, setLoading] = useState(true);

  const [bannerForm, setBannerForm] = useState({ placement: "app_home", title: "", headline: "", imageUrl: "" });
  const [newCategory, setNewCategory] = useState({ kind: "art_form", name: "" });

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [b, c, s, a] = await Promise.all([
        adminApi.banners(),
        adminApi.categories(),
        adminApi.categorySuggestions("pending"),
        adminApi.artists({ pageSize: 100 }),
      ]);
      setBanners(b);
      setCategories(c);
      setSuggestions(s);
      setFeatured(a.items.filter((r) => r.featured));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load marketing data");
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

  const canContent = can("content.manage");
  const canCategories = can("categories.manage");
  const canFeature = can("artworks.feature");

  return (
    <>
      <PageHeader
        title="Marketing"
        subtitle="Banners, categories and featured artists — all changes are audited."
        actions={
          canContent ? (
            <button className="btn-primary" onClick={() => setShowBannerForm(true)}>
              <Plus size={16} /> New banner
            </button>
          ) : null
        }
      />

      {error ? <ErrorBanner message={error} onRetry={() => setTick((t) => t + 1)} /> : null}
      {loading ? <Spinner /> : null}

      <Card title="Banners">
        {banners.length === 0 ? <EmptyState message="No banners yet. Create one to promote the marketplace." /> : null}
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Placement</th>
                <th>Headline</th>
                <th>Status</th>
                <th>Updated</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {banners.map((bn) => (
                <tr key={bn.id}>
                  <td style={{ fontWeight: 600, color: "var(--kk-maroon)" }}>{bn.title}</td>
                  <td style={{ color: "var(--kk-muted)" }}>{bn.placement.replace(/_/g, " ")}</td>
                  <td>{bn.headline}</td>
                  <td><StatusBadge status={bn.status} /></td>
                  <td style={{ color: "var(--kk-muted)" }}>{formatDate(bn.updatedAt)}</td>
                  <td style={{ textAlign: "right" }}>
                    {canContent ? (
                      <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
                        {bn.status === "live" ? (
                          <button className="btn-secondary" style={{ padding: "0.35rem 0.7rem", fontSize: "0.78rem" }} disabled={busy} onClick={() => act(() => adminApi.unpublishBanner(bn.id))}>
                            Unpublish
                          </button>
                        ) : (
                          <button className="btn-approve" style={{ padding: "0.35rem 0.7rem", fontSize: "0.78rem" }} disabled={busy} onClick={() => act(() => adminApi.publishBanner(bn.id))}>
                            Publish
                          </button>
                        )}
                        <button className="btn-decline" style={{ padding: "0.35rem 0.7rem", fontSize: "0.78rem" }} disabled={busy} onClick={() => act(() => adminApi.deleteBanner(bn.id))}>
                          Delete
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

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", alignItems: "start" }}>
        <Card title="Categories" actions={
          canCategories ? (
            <div style={{ display: "flex", gap: 6 }}>
              <select value={newCategory.kind} onChange={(e) => setNewCategory({ ...newCategory, kind: e.target.value })} className="field-select" style={{ padding: "0.4rem", borderRadius: 8, border: "1px solid var(--kk-line)" }}>
                <option value="art_form">Art form</option>
                <option value="style">Style</option>
              </select>
              <input value={newCategory.name} onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })} placeholder="Name" style={{ padding: "0.4rem", borderRadius: 8, border: "1px solid var(--kk-line)", width: 120 }} />
              <button className="btn-secondary" style={{ padding: "0.4rem 0.7rem" }} disabled={busy || !newCategory.name.trim()} onClick={() => act(async () => { await adminApi.createCategory({ kind: newCategory.kind, name: newCategory.name.trim() }); setNewCategory({ ...newCategory, name: "" }); })}>
                Add
              </button>
            </div>
          ) : undefined
        }>
          {categories.length === 0 ? <EmptyState message="No categories." /> : null}
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Kind</th>
                  <th>Works</th>
                  <th>Visible</th>
                  <th style={{ textAlign: "right" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600 }}>{c.name}</td>
                    <td style={{ color: "var(--kk-muted)" }}>{c.kind.replace(/_/g, " ")}</td>
                    <td>{c.workCount}</td>
                    <td><StatusBadge status={c.visible ? "visible" : "hidden"} /></td>
                    <td style={{ textAlign: "right" }}>
                      {canCategories ? (
                        <button className="btn-secondary" style={{ padding: "0.35rem 0.7rem", fontSize: "0.78rem" }} disabled={busy} onClick={() => act(() => adminApi.updateCategory(c.id, { visible: !c.visible }))}>
                          {c.visible ? <EyeOff size={13} /> : <Eye size={13} />} {c.visible ? "Hide" : "Show"}
                        </button>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Category suggestions">
          {suggestions.length === 0 ? <EmptyState message="No pending suggestions." /> : null}
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Kind</th>
                  <th>Suggested by</th>
                  <th style={{ textAlign: "right" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {suggestions.map((sg) => (
                  <tr key={sg.id}>
                    <td style={{ fontWeight: 600 }}>{sg.name}</td>
                    <td style={{ color: "var(--kk-muted)" }}>{sg.kind.replace(/_/g, " ")}</td>
                    <td>{sg.artistName || "—"}</td>
                    <td style={{ textAlign: "right" }}>
                      {canCategories ? (
                        <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
                          <button className="btn-approve" style={{ padding: "0.35rem 0.7rem", fontSize: "0.78rem" }} disabled={busy} onClick={() => act(() => adminApi.approveSuggestion(sg.id))}>
                            <Check size={13} /> Approve
                          </button>
                          <button className="btn-decline" style={{ padding: "0.35rem 0.7rem", fontSize: "0.78rem" }} disabled={busy} onClick={() => {
                            const n = promptText("Why decline this suggestion?");
                            if (n) act(() => adminApi.rejectSuggestion(sg.id, n));
                          }}>
                            <X size={13} /> Decline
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
      </div>

      <Card title="Featured artists">
        {featured.length === 0 ? <EmptyState message="No featured artists." /> : null}
        <div className="featured-grid">
          {featured.map((a) => (
            <div className="featured-card" key={a.id}>
              <div className="featured-img" style={{ display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 6 }}>
                <span style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--kk-terracotta-tint)", color: "var(--kk-terracotta-deep)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "1.4rem", fontFamily: "var(--kk-serif)" }}>
                  {(a.name || "?").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase()}
                </span>
                <span style={{ fontSize: "0.7rem", color: "var(--kk-muted)", textTransform: "uppercase", letterSpacing: 1 }}>Featured</span>
              </div>
              <div className="featured-card-info">
                <h4>{a.name}</h4>
                <p>{a.artForm || "Artist"}</p>
                {canFeature ? (
                  <button className="change-featured-btn" disabled={busy} onClick={() => act(() => adminApi.updateArtist(a.id, { featured: false }))}>
                    Remove featured
                  </button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {showBannerForm ? (
        <div className="modal-backdrop" onClick={() => setShowBannerForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>New banner</h3>
            <p className="modal-sub">Saved as a draft; publish it to make it live.</p>
            <div className="field">
              <label>Placement</label>
              <select value={bannerForm.placement} onChange={(e) => setBannerForm({ ...bannerForm, placement: e.target.value })}>
                <option value="app_home">App home</option>
                <option value="website_hero">Website hero</option>
                <option value="today_story">Today&apos;s story</option>
              </select>
            </div>
            <div className="field">
              <label>Title</label>
              <input value={bannerForm.title} onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })} placeholder="Internal title" />
            </div>
            <div className="field">
              <label>Headline</label>
              <input value={bannerForm.headline} onChange={(e) => setBannerForm({ ...bannerForm, headline: e.target.value })} placeholder="Shown to buyers" />
            </div>
            <div className="field">
              <label>Image URL (optional)</label>
              <input value={bannerForm.imageUrl} onChange={(e) => setBannerForm({ ...bannerForm, imageUrl: e.target.value })} placeholder="https://…" />
            </div>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setShowBannerForm(false)}>Cancel</button>
              <button className="btn-primary" disabled={busy || !bannerForm.title.trim() || !bannerForm.headline.trim()} onClick={() => act(async () => { await adminApi.createBanner(bannerForm); setShowBannerForm(false); setBannerForm({ placement: "app_home", title: "", headline: "", imageUrl: "" }); })}>
                Save draft
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

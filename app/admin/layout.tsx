"use client";

import "../admin.css";
import "../responsive.css";
import {
  LayoutDashboard,
  Users,
  Banknote,
  TrendingUp,
  Percent,
  Camera,
  LifeBuoy,
  ShieldAlert,
  FileClock,
  Tag,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { AdminAuthProvider, useAdmin } from "../../components/admin/AdminAuth";
import { Spinner } from "../../components/admin/ui";
import type { Permission } from "../../lib/adminApi";

interface NavItem {
  href: string;
  icon: React.ReactNode;
  label: string;
  permission: Permission;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/admin", icon: <LayoutDashboard size={20} />, label: "Dashboard", permission: "dashboard.view" },
  { href: "/admin/approvals", icon: <Users size={20} />, label: "Artist Approvals", permission: "artists.verify" },
  { href: "/admin/pricing", icon: <Tag size={20} />, label: "Artwork Pricing", permission: "artworks.view" },
  { href: "/admin/escrow", icon: <Banknote size={20} />, label: "Escrow & Payouts", permission: "escrow.view" },
  { href: "/admin/sales", icon: <TrendingUp size={20} />, label: "Sales Analytics", permission: "analytics.view" },
  { href: "/admin/marketing", icon: <Camera size={20} />, label: "Marketing", permission: "content.manage" },
  { href: "/admin/commission", icon: <Percent size={20} />, label: "Commission Settings", permission: "settings.view" },
  { href: "/admin/support", icon: <LifeBuoy size={20} />, label: "Support Center", permission: "support.manage" },
  { href: "/admin/roles", icon: <ShieldAlert size={20} />, label: "Roles & Permissions", permission: "admins.manage" },
  { href: "/admin/audit", icon: <FileClock size={20} />, label: "Audit Logs", permission: "audit.view" },
];

function AdminShell({ children }: { children: React.ReactNode }) {
  const { admin, ready, can, logout } = useAdmin();
  const pathname = usePathname();

  if (!ready) {
    return (
      <div className="admin-layout">
        <main className="admin-main" style={{ alignItems: "center", justifyContent: "center" }}>
          <Spinner label="Loading console…" />
        </main>
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="admin-layout">
        <main className="admin-main" style={{ alignItems: "center", justifyContent: "center" }}>
          <div className="auth-card" style={{ textAlign: "center" }}>
            <h2 style={{ marginBottom: "0.5rem" }}>Sign in required</h2>
            <p style={{ color: "var(--kk-muted)", marginBottom: "1rem" }}>
              Use an admin account to open the KalaSetu console.
            </p>
            <Link href="/login" className="btn-primary" style={{ textDecoration: "none" }}>
              Go to sign in
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const items = NAV_ITEMS.filter((item) => can(item.permission));

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <Image
            src="/Kalasetu_NObg.png"
            alt="KalaSetu Logo"
            width={150}
            height={64}
            style={{ objectFit: "contain" }}
          />
          <span
            style={{
              display: "block",
              fontSize: "0.7rem",
              color: "#e8d5c0",
              textTransform: "uppercase",
              letterSpacing: 1,
              fontWeight: 700,
            }}
          >
            {admin.role} console
          </span>
        </div>

        <nav className="admin-nav">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`admin-nav-item ${pathname === item.href ? "active" : ""}`}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="admin-logout">
          <button onClick={() => logout()}>
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <div className="admin-topbar">
          <span />
          <div className="admin-identity">
            <Image
              src="/Kalasetu_NObg.png"
              alt=""
              width={32}
              height={32}
              style={{ objectFit: "contain", borderRadius: "50%", background: "var(--kk-cream-deep)" }}
            />
            <div className="who">
              <b>{admin.name}</b>
              <span>{admin.role}</span>
            </div>
          </div>
        </div>
        {children}
      </main>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminAuthProvider>
      <AdminShell>{children}</AdminShell>
    </AdminAuthProvider>
  );
}

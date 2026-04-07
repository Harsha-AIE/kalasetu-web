"use client";

import "../admin.css";
import "../responsive.css";
import { 
  LayoutDashboard, Users, ShoppingBag, Banknote, Settings, 
  Percent, Pickaxe, TrendingUp, HandHeart, Tag, 
  Camera, LifeBuoy, ShieldAlert, FileClock 
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function AdminSidebarContent() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'super'; // Default to super if not specified

  const allNavItems = [
    { href: "/admin", icon: <LayoutDashboard size={20} />, label: "Dashboard", roles: ["super", "support", "marketing", "employee"] },
    { href: "/admin/approvals", icon: <Users size={20} />, label: "Artist Approvals", roles: ["super", "employee"] },
    { href: "/admin/pricing", icon: <Tag size={20} />, label: "Artwork Pricing", roles: ["super", "employee"] },
    { href: "/admin/escrow", icon: <Banknote size={20} />, label: "Escrow Management", roles: ["super"] },
    { href: "/admin/sales", icon: <TrendingUp size={20} />, label: "Sales Analytics", roles: ["super", "marketing"] },
    { href: "/admin/marketing", icon: <Camera size={20} />, label: "Marketing", roles: ["super", "marketing"] },
    { href: "/admin/commission", icon: <Percent size={20} />, label: "Commission Settings", roles: ["super"] },
    { href: "/admin/support", icon: <LifeBuoy size={20} />, label: "Support Center", roles: ["super", "support"] },
    { href: "/admin/roles", icon: <ShieldAlert size={20} />, label: "Roles & Permissions", roles: ["super"] },
    { href: "/admin/audit", icon: <FileClock size={20} />, label: "Audit Logs", roles: ["super"] },
  ];

  const filteredItems = allNavItems.filter(item => item.roles.includes(role));

  return (
    <aside className="admin-sidebar">
      <div className="admin-brand">
        <div className="brand-icon" style={{ width: 24, height: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
          <div style={{ background: 'var(--primary)', borderRadius: 3 }}></div>
          <div style={{ background: 'var(--primary)', borderRadius: 3 }}></div>
          <div style={{ background: 'var(--primary)', borderRadius: 3 }}></div>
          <div style={{ border: '2px solid var(--primary)', borderRadius: 3 }}></div>
        </div>
        <div>
          KalaSetu Co
          <span style={{ display: 'block', fontSize: '0.6rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>
            {role.toUpperCase()} Console
          </span>
        </div>
      </div>

      <nav className="admin-nav">
        {filteredItems.map((item, index) => (
          <Link key={index} href={`${item.href}?role=${role}`} className="admin-nav-item">
            {item.icon}
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="admin-logout">
        <Link href="/" style={{ textDecoration: 'none' }}>
          <button>
            <LogOut size={16} />
            Logout
          </button>
        </Link>
      </div>
    </aside>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-layout">
      <Suspense fallback={<div>Loading Sidebar...</div>}>
        <AdminSidebarContent />
      </Suspense>
      
      <main className="admin-main">
        {children}
      </main>
    </div>
  );
}

const LogOut = ({ size }: { size: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
    <polyline points="16 17 21 12 16 7"></polyline>
    <line x1="21" y1="12" x2="9" y2="12"></line>
  </svg>
);

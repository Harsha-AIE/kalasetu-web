import { Search, Bell, Users, Banknote, ShieldAlert } from "lucide-react";
import Image from "next/image";

export default function AdminDashboard() {
  const recentOrders = [
    { id: "#KS-101", buyer: "Varun Karthik", artist: "Ravi Varma", amount: "₹45,000", date: "Oct 24, 2026", status: "Delivered", statusClass: "status-delivered", avatar: "/avatar_female_1775553718955.png" },
    { id: "#KS-102", buyer: "Sudeep Raaj", artist: "Anjali Devi", amount: "₹12,500", date: "Oct 25, 2026", status: "Pending", statusClass: "status-pending", avatar: "/avatar_male_1775553735186.png" },
    { id: "#KS-103", buyer: "Sanya M.", artist: "Karan Singh", amount: "₹8,200", date: "Oct 25, 2026", status: "Delivered", statusClass: "status-delivered", avatar: "/avatar_female_1775553718955.png" },
    { id: "#KS-104", buyer: "Rahul Nair", artist: "Meera Bai", amount: "₹32,000", date: "Oct 26, 2026", status: "Processing", statusClass: "status-processing", avatar: "/avatar_male_1775553735186.png" },
    { id: "#KS-105", buyer: "Priya K.", artist: "Amitav G.", amount: "₹15,000", date: "Oct 26, 2026", status: "Cancelled", statusClass: "status-cancelled", avatar: "/avatar_female_1775553718955.png" }
  ];

  return (
    <>
      <header className="admin-header">
        <div className="admin-header-title">
          <h1>Namaste, Varun & Sudeep</h1>
          <p>Welcome to the KalaSetu Co control center.</p>
        </div>
        
        <div className="admin-header-actions">
          <div className="admin-search">
            <Search size={16} className="admin-search-icon" />
            <input type="text" placeholder="Search orders..." />
          </div>
          <div className="admin-bell">
            <Bell size={20} />
          </div>
          <Image src="/avatar_female_1775553718955.png" alt="Admin Avatar" width={40} height={40} className="admin-avatar" />
        </div>
      </header>

      <div className="admin-stats-grid">
        <div className="stat-card">
          <div className="stat-info">
            <h3>Total Artists</h3>
            <div className="value">124</div>
            <div className="trend positive">↑ 5% this month</div>
          </div>
          <div className="stat-icon"><Users size={24} /></div>
        </div>
        
        <div className="stat-card">
          <div className="stat-info">
            <h3>Total Sales</h3>
            <div className="value">₹12.0 Lakhs</div>
            <div className="trend positive">↑ 12% this month</div>
          </div>
          <div className="stat-icon"><Banknote size={24} /></div>
        </div>
        
        <div className="stat-card">
          <div className="stat-info">
            <h3>Pending Approvals</h3>
            <div className="value">12</div>
            <div className="trend warning">⚠ Attention required</div>
          </div>
          <div className="stat-icon"><ShieldAlert size={24} /></div>
        </div>
      </div>

      <div className="admin-table-card">
        <div className="admin-table-header">
          <h2>Recent Orders</h2>
          <a href="#">View All</a>
        </div>
        
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Buyer</th>
              <th>Artist</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 500, color: 'var(--text-muted)' }}>{order.id}</td>
                <td>
                  <div className="avatar-cell">
                    <Image src={order.avatar} alt={order.buyer} width={32} height={32} className="small-avatar" />
                    <span style={{ fontWeight: 500 }}>{order.buyer}</span>
                  </div>
                </td>
                <td style={{ color: 'var(--text-muted)' }}>{order.artist}</td>
                <td style={{ fontWeight: 600 }}>{order.amount}</td>
                <td style={{ color: 'var(--text-muted)' }}>{order.date}</td>
                <td>
                  <span className={`status-badge ${order.statusClass}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

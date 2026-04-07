import { Search, Filter, Download, Lock, CheckCircle2, ShieldAlert } from "lucide-react";
import Image from "next/image";

export default function EscrowManagement() {
  const payouts = [
    { id: "#KS-88921", artist: "Varun Karthik", sale: "₹45,000", comm: "₹6,750", final: "₹38,250", date: "Oct 24, 2026", img: "/avatar_male_1775553735186.png" },
    { id: "#KS-88945", artist: "Sudeep Raaj", sale: "₹1,20,000", comm: "₹18,000", final: "₹1,02,000", date: "Oct 25, 2026", img: "/avatar_female_1775553718955.png" },
    { id: "#KS-89012", artist: "Amit Das", sale: "₹18,500", comm: "₹2,775", final: "₹15,725", date: "Oct 26, 2026", img: "/avatar_male_1775553735186.png" },
    { id: "#KS-89056", artist: "Ananya M.", sale: "₹75,000", comm: "₹11,250", final: "₹63,750", date: "Oct 26, 2026", img: "/avatar_female_1775553718955.png" }
  ];

  return (
    <>
      <header className="admin-header">
        <div className="admin-header-title">
          <h1>Escrow & Payout Release</h1>
          <p>Monitor artist earnings and authorize pending fund transfers for KalaSetu Co.</p>
        </div>
        <div className="admin-header-actions">
          <div className="admin-search">
            <Search size={16} className="admin-search-icon" />
            <input type="text" placeholder="Search orders or artists..." />
          </div>
        </div>
      </header>

      <div className="admin-stats-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="stat-card" style={{ borderColor: '#FCD34D' }}>
          <div className="stat-info">
            <h3>FUNDS IN ESCROW</h3>
            <div className="value">₹45.0 Lakhs</div>
            <div className="trend positive">↑ 12% from last month</div>
          </div>
          <div className="stat-icon" style={{ background: '#FFFBEB', color: '#D97706' }}><Lock size={24} /></div>
        </div>
        
        <div className="stat-card">
          <div className="stat-info">
            <h3>TOTAL PAYOUTS</h3>
            <div className="value">₹1.28 Cr</div>
            <div className="trend" style={{ color: 'var(--text-muted)' }}>Last payout 2h ago</div>
          </div>
          <div className="stat-icon" style={{ background: '#ECFDF5', color: '#10B981' }}><CheckCircle2 size={24} /></div>
        </div>
      </div>

      <div className="admin-table-card">
        <div className="admin-table-header">
          <h2>Pending Payouts</h2>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-secondary"><Filter size={16} /> Filter</button>
            <button className="btn-secondary"><Download size={16} /> Export</button>
          </div>
        </div>
        
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Artist Name</th>
              <th>Sale Amount</th>
              <th>Commission (15%)</th>
              <th>Final Payout</th>
              <th>Delivery Confirmed</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {payouts.map((row, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 500, color: 'var(--text-muted)' }}>{row.id}</td>
                <td>
                  <div className="avatar-cell">
                    <Image src={row.img} alt={row.artist} width={32} height={32} className="small-avatar" />
                    <span style={{ fontWeight: 500 }}>{row.artist}</span>
                  </div>
                </td>
                <td style={{ fontWeight: 600 }}>{row.sale}</td>
                <td style={{ color: 'var(--text-muted)' }}>{row.comm}</td>
                <td style={{ fontWeight: 600, color: '#D97706' }}>{row.final}</td>
                <td>
                  <span className="status-badge status-delivered">{row.date}</span>
                </td>
                <td>
                  <button className="btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>Release Funds</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          <span>Showing 1-4 of 28 pending payouts</span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button style={{ padding: '0.25rem 0.75rem', border: '1px solid #EAEAEA', borderRadius: 4, background: '#FFF9E6', color: 'var(--primary-hover)', fontWeight: 600 }}>1</button>
            <button style={{ padding: '0.25rem 0.75rem', border: '1px solid #EAEAEA', borderRadius: 4, background: 'white' }}>2</button>
            <button style={{ padding: '0.25rem 0.75rem', border: '1px solid #EAEAEA', borderRadius: 4, background: 'white' }}>3</button>
            <button style={{ padding: '0.25rem 0.75rem', border: '1px solid #EAEAEA', borderRadius: 4, background: 'white' }}>&gt;</button>
          </div>
        </div>
      </div>

      <div style={{ background: '#FFFBEB', padding: '1.5rem', borderRadius: '12px', display: 'flex', gap: '1rem', marginTop: '1.5rem', border: '1px solid #FEF3C7' }}>
        <ShieldAlert style={{ color: '#D97706', flexShrink: 0 }} />
        <div>
          <h4 style={{ color: '#92400E', marginBottom: '0.25rem', fontSize: '0.95rem' }}>Security Note: Fund Release Policy</h4>
          <p style={{ color: '#B45309', fontSize: '0.85rem', lineHeight: 1.5 }}>By clicking "Release Funds", you confirm that the artwork has been successfully delivered and accepted by the buyer. Payouts are final and will be credited to the artist's verified bank account within 2-3 business days. Commission is automatically deducted from the gross sale amount.</p>
        </div>
      </div>
    </>
  );
}

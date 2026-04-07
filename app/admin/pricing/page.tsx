import { Filter, Download, CheckCircle2, TrendingUp, AlertTriangle } from "lucide-react";
import Image from "next/image";

export default function PricingOversight() {
  const listings = [
    { title: "The Eternal Bloom", type: "MADHUBANI STYLE", artist: "Anjali Sharma", price: "₹45,000", est: "₹42,000 - ₹48,000", status: "ok", img: "/artwork_madhubani_1775553755368.png" },
    { title: "Daily Life Harmony", type: "PATTACHITRA", artist: "Ramesh Jha", price: "₹12,500", est: "₹10,000 - ₹13,000", status: "ok", img: "/hero_background_1775553703230.png" },
    { title: "Divine Love", type: "KALAMKARI", artist: "Sita Devi", price: "₹85,000", est: "₹80,000 - ₹95,000", status: "ok", img: "/artwork_madhubani_1775553755368.png" },
    { title: "Metallic Fusion", type: "CONTEMPORARY", artist: "Vikram Singh", price: "₹1,32,000", est: "₹30,000 - ₹35,000", status: "flag", img: "/hero_background_1775553703230.png" },
    { title: "Himalayan Solitude", type: "OIL ON CANVAS", artist: "Priya Nair", price: "₹68,000", est: "₹65,000 - ₹72,000", status: "ok", img: "/artwork_madhubani_1775553755368.png" },
  ];

  return (
    <>
      <header className="admin-header">
        <div className="admin-header-title">
          <h1>Artwork Pricing Oversight</h1>
          <p>Review and validate valuations for newly listed masterpieces. Ensure fair market pricing for the KalaSetu ecosystem.</p>
        </div>
        <div className="admin-header-actions" style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn-secondary"><Filter size={16} /> Filter</button>
          <button className="btn-secondary"><Download size={16} /> Export</button>
        </div>
      </header>

      <div className="admin-table-card">
        <div className="admin-table-header">
          <h2>Recently Listed Artworks</h2>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Showing 12 pending reviews</span>
        </div>
        
        <table>
          <thead>
            <tr>
              <th>Artwork</th>
              <th>Title</th>
              <th>Artist</th>
              <th>Proposed Price (₹)</th>
              <th>Est. Market Value (₹)</th>
              <th></th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {listings.map((item, i) => (
              <tr key={i}>
                <td>
                  <Image src={item.img} alt={item.title} width={60} height={40} style={{ borderRadius: 4, objectFit: 'cover' }} />
                </td>
                <td>
                  <div style={{ fontWeight: 600 }}>{item.title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{item.type}</div>
                </td>
                <td style={{ color: 'var(--text-muted)' }}>{item.artist}</td>
                <td style={{ fontWeight: 600, color: item.status === 'flag' ? '#DC2626' : 'inherit' }}>{item.price}</td>
                <td style={{ color: 'var(--text-muted)' }}>{item.est}</td>
                <td>
                  {item.status === 'ok' ? (
                    <CheckCircle2 size={16} style={{ color: '#10B981' }} />
                  ) : (
                    <AlertTriangle size={16} style={{ color: '#DC2626' }} />
                  )}
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>Approve Price</button>
                    {item.status === 'ok' ? (
                      <button className="btn-secondary" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>Flag</button>
                    ) : (
                      <button className="btn-secondary" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem', background: '#FEE2E2', color: '#991B1B', borderColor: '#FCA5A5' }}>Flagged</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          <span>Showing 1 to 5 of 48 listings</span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button style={{ padding: '0.25rem 0.75rem', border: '1px solid #EAEAEA', borderRadius: 4, background: 'white' }}>&lt;</button>
            <button style={{ padding: '0.25rem 0.75rem', border: '1px solid #EAEAEA', borderRadius: 4, background: '#FFF9E6', color: 'var(--primary-hover)', fontWeight: 600 }}>1</button>
            <button style={{ padding: '0.25rem 0.75rem', border: '1px solid #EAEAEA', borderRadius: 4, background: 'white' }}>2</button>
            <button style={{ padding: '0.25rem 0.75rem', border: '1px solid #EAEAEA', borderRadius: 4, background: 'white' }}>3</button>
            <button style={{ padding: '0.25rem 0.75rem', border: 'transparent', background: 'transparent' }}>...</button>
            <button style={{ padding: '0.25rem 0.75rem', border: '1px solid #EAEAEA', borderRadius: 4, background: 'white' }}>10</button>
            <button style={{ padding: '0.25rem 0.75rem', border: '1px solid #EAEAEA', borderRadius: 4, background: 'white' }}>&gt;</button>
          </div>
        </div>
      </div>

      <div className="admin-stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: '2rem' }}>
        <div className="stat-card" style={{ padding: '1.25rem' }}>
          <div className="stat-icon" style={{ background: '#FAFAFA', color: '#FCD34D' }}><TrendingUp size={20} /></div>
          <div className="stat-info" style={{ marginLeft: '1rem' }}>
            <h3 style={{ fontSize: '0.75rem' }}>AVG. VALUATION</h3>
            <div className="value" style={{ fontSize: '1.5rem' }}>₹54,200</div>
          </div>
        </div>
        
        <div className="stat-card" style={{ padding: '1.25rem' }}>
          <div className="stat-icon" style={{ background: '#EFF6FF', color: '#3B82F6' }}><CheckCircle2 size={20} /></div>
          <div className="stat-info" style={{ marginLeft: '1rem' }}>
            <h3 style={{ fontSize: '0.75rem' }}>APPROVED TODAY</h3>
            <div className="value" style={{ fontSize: '1.5rem' }}>28 Works</div>
          </div>
        </div>

        <div className="stat-card" style={{ padding: '1.25rem', borderColor: '#FEE2E2', background: '#FEF2F2' }}>
          <div className="stat-icon" style={{ background: '#FEE2E2', color: '#EF4444' }}><AlertTriangle size={20} /></div>
          <div className="stat-info" style={{ marginLeft: '1rem' }}>
            <h3 style={{ fontSize: '0.75rem', color: '#B91C1C' }}>PENDING FLAGS</h3>
            <div className="value" style={{ fontSize: '1.5rem', color: '#991B1B' }}>14 Issues</div>
          </div>
        </div>
      </div>
    </>
  );
}

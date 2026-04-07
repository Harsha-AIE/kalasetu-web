import { Download, Banknote, Tag, ShoppingBag, Plus, Lock } from "lucide-react";
import Image from "next/image";

export default function SalesDashboard() {
  return (
    <>
      <header className="admin-header">
        <div className="admin-header-title">
          <h1>Sales Dashboard</h1>
          <p>Real-time overview of KalaSetu Co's commercial performance.</p>
        </div>
        <div className="admin-header-actions">
          <button className="btn-primary"><Download size={16} /> Download Detailed Report</button>
        </div>
      </header>

      <div className="admin-stats-grid">
        <div className="stat-card">
          <div className="stat-info">
            <h3>Total Revenue</h3>
            <div className="value">₹1.2 Cr</div>
            <div className="trend positive">↑ 12% vs LY</div>
          </div>
          <div className="stat-icon" style={{ background: '#FFFBEB', color: '#D97706' }}><Banknote size={24} /></div>
        </div>
        
        <div className="stat-card">
          <div className="stat-info">
            <h3>Total Pieces Sold</h3>
            <div className="value">842</div>
            <div className="trend positive">↑ 5% vs LY</div>
          </div>
          <div className="stat-icon" style={{ background: '#F0FDF4', color: '#16A34A' }}><Tag size={24} /></div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <h3>Average Order Value</h3>
            <div className="value">₹14,250</div>
            <div className="trend positive">↑ 8% vs LY</div>
          </div>
          <div className="stat-icon" style={{ background: '#EFF6FF', color: '#2563EB' }}><ShoppingBag size={24} /></div>
        </div>
      </div>

      <div className="admin-content-card">
        <div className="admin-card-header">
          <div>
            <h2 style={{ fontFamily: 'var(--font-inter)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.25rem' }}>Monthly Sales Trends</h2>
            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><span style={{ color: 'var(--primary)' }}>●</span> CURRENT YEAR</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><span style={{ color: '#10B981' }}>●</span> PREVIOUS YEAR</span>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total YTD Revenue</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>₹1,20,45,000</div>
          </div>
        </div>
        
        <div style={{ height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed #EAEAEA', borderRadius: 8, background: '#FAFAFA', color: '#ccc' }}>
          <p>Chart Widget Placeholder</p>
        </div>
      </div>

      <div className="admin-table-card">
        <div className="admin-table-header">
          <h2>Top Performing Artists</h2>
          <button className="btn-primary" style={{ padding: '0.4rem 1rem' }}><Plus size={16} /> New Entry</button>
        </div>
        
        <table>
          <thead>
            <tr>
              <th>Artist Name</th>
              <th>Art Form</th>
              <th>Pieces Sold</th>
              <th>Revenue Generated</th>
              <th>Trend</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <div className="avatar-cell">
                  <Image src="/avatar_female_1775553718955.png" alt="Artist" width={32} height={32} className="small-avatar" />
                  <span style={{ fontWeight: 500 }}>Meera Bai</span>
                </div>
              </td>
              <td style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Madhubani Painting</td>
              <td style={{ fontWeight: 600 }}>142</td>
              <td style={{ fontWeight: 600 }}>₹24,50,000</td>
              <td style={{ color: '#10B981' }}>↑</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

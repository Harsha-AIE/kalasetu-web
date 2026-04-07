import { Plus, Eye, Edit2 } from "lucide-react";
import Image from "next/image";

export default function MarketingCampaigns() {
  return (
    <>
      <header className="admin-header">
        <div className="admin-header-title">
          <h1>Marketing Campaigns</h1>
          <p>Manage seasonal promotions, discounts, and artist highlights for KalaSetu Co.</p>
        </div>
        <div className="admin-header-actions">
          <button className="btn-primary"><Plus size={16} /> Create New Campaign</button>
        </div>
      </header>

      <div className="admin-table-card" style={{ marginBottom: '3rem' }}>
        <table>
          <thead>
            <tr>
              <th>Campaign Name</th>
              <th>Discount %</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ fontWeight: 600 }}>Diwali Dhamaka</td>
              <td>20%</td>
              <td style={{ color: 'var(--text-muted)' }}>Oct 20, 2026</td>
              <td style={{ color: 'var(--text-muted)' }}>Nov 15, 2026</td>
              <td><span className="status-badge status-active">● Active</span></td>
              <td><Edit2 size={16} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} /></td>
            </tr>
            <tr>
              <td style={{ fontWeight: 600 }}>Winter Weaver Sale</td>
              <td>15%</td>
              <td style={{ color: 'var(--text-muted)' }}>Dec 01, 2026</td>
              <td style={{ color: 'var(--text-muted)' }}>Dec 31, 2026</td>
              <td><span className="status-badge status-scheduled">● Scheduled</span></td>
              <td><Edit2 size={16} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} /></td>
            </tr>
            <tr>
              <td style={{ fontWeight: 600 }}>End of Monsoon</td>
              <td>30%</td>
              <td style={{ color: 'var(--text-muted)' }}>Aug 01, 2026</td>
              <td style={{ color: 'var(--text-muted)' }}>Aug 31, 2026</td>
              <td><span className="status-badge status-ended">● Ended</span></td>
              <td><Eye size={16} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-playfair)', fontSize: '1.25rem' }}>
          <span style={{ color: 'var(--primary)' }}>✦</span> Featured Artists Management
        </h3>
        <a href="#" style={{ color: 'var(--primary-hover)', fontSize: '0.9rem', fontWeight: 600 }}>Reorder List</a>
      </div>

      <div className="featured-grid">
        <div className="featured-card">
          <Image src="/avatar_male_1775553735186.png" alt="Varun Karthik" width={200} height={200} className="featured-img" />
          <div className="featured-card-info">
            <h4>Varun Karthik</h4>
            <p>Madhubani Artist</p>
            <button className="change-featured-btn">CHANGE FEATURED ARTIST</button>
          </div>
        </div>
        
        <div className="featured-card">
          <Image src="/avatar_female_1775553718955.png" alt="Sudeep Raaj" width={200} height={200} className="featured-img" />
          <div className="featured-card-info">
            <h4>Sudeep Raaj</h4>
            <p>Pattachitra Master</p>
            <button className="change-featured-btn">CHANGE FEATURED ARTIST</button>
          </div>
        </div>

        <div className="featured-card">
          <Image src="/avatar_male_1775553735186.png" alt="Arjun Prajapati" width={200} height={200} className="featured-img" />
          <div className="featured-card-info">
            <h4>Arjun Prajapati</h4>
            <p>Terracotta Sculptor</p>
            <button className="change-featured-btn">CHANGE FEATURED ARTIST</button>
          </div>
        </div>

        <div className="featured-card">
          <Image src="/avatar_female_1775553718955.png" alt="Meera Bai" width={200} height={200} className="featured-img" />
          <div className="featured-card-info">
            <h4>Meera Bai</h4>
            <p>Blue Pottery Artist</p>
            <button className="change-featured-btn">CHANGE FEATURED ARTIST</button>
          </div>
        </div>
      </div>
      
      <div style={{ marginTop: '3rem' }}>
        <button className="btn-secondary" style={{ background: '#111', color: 'white', border: 'none' }}><Eye size={16} /> View Storefront</button>
      </div>
    </>
  );
}

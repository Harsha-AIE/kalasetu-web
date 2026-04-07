import { Percent, Building2, PlusCircle } from "lucide-react";
import Image from "next/image";

export default function CommissionSettings() {
  return (
    <>
      <header className="admin-header">
        <div className="admin-header-title">
          <h1>Commission Settings</h1>
          <p>Configure platform-wide transaction fees and manage specialized rates for preferred artistic partners.</p>
        </div>
      </header>

      <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-playfair)', fontSize: '1.25rem', marginBottom: '1.5rem' }}>
        <span style={{ color: 'var(--primary)' }}>—</span> Global Commission
      </h3>

      <div className="settings-section">
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Set Global Rate</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', maxWidth: 400 }}>
            This percentage will be applied to all standard transactions across the platform unless an artist-specific exception is defined below.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Commission Rate (%)</label>
              <div className="settings-input-group">
                <input type="number" defaultValue="15" />
                <div className="addon">%</div>
              </div>
            </div>
            <button className="btn-primary">Save Settings</button>
          </div>
        </div>
        
        <div style={{ background: '#FAFAFA', border: '1px solid #EAEAEA', borderRadius: '12px', padding: '3rem 2rem', textAlign: 'center', width: 250 }}>
          <Building2 size={48} style={{ color: '#EAEAEA', margin: '0 auto 1rem' }} />
          <div style={{ color: '#CCC', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, fontSize: '0.85rem' }}>Revenue Model</div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-playfair)', fontSize: '1.25rem' }}>
          <span style={{ color: 'var(--primary)' }}>—</span> Artist-Specific Exceptions
        </h3>
        <button style={{ color: 'var(--primary-hover)', background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, cursor: 'pointer' }}>
          <PlusCircle size={16} /> Add Exception
        </button>
      </div>

      <div className="admin-table-card">
        <table>
          <thead>
            <tr>
              <th>Artist Name</th>
              <th>Custom Commission (%)</th>
              <th>Reason for Exception</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <div className="avatar-cell">
                  <Image src="/avatar_female_1775553718955.png" alt="Artist" width={32} height={32} className="small-avatar" />
                  <span style={{ fontWeight: 500 }}>Ananya Sharma</span>
                </div>
              </td>
              <td style={{ fontWeight: 600 }}>10%</td>
              <td style={{ color: 'var(--text-muted)' }}>Early Platform Adopter Perk</td>
              <td style={{ textAlign: 'right' }}>
                <a href="#" style={{ color: 'var(--text-muted)', marginRight: '1rem', fontSize: '0.85rem', fontWeight: 500 }}>Edit</a>
                <a href="#" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 500 }}>Remove</a>
              </td>
            </tr>
            <tr>
              <td>
                <div className="avatar-cell">
                  <Image src="/avatar_female_1775553718955.png" alt="Artist" width={32} height={32} className="small-avatar" />
                  <span style={{ fontWeight: 500 }}>Priya Iyer</span>
                </div>
              </td>
              <td style={{ fontWeight: 600 }}>12%</td>
              <td style={{ color: 'var(--text-muted)' }}>Preferred Cultural Partner</td>
              <td style={{ textAlign: 'right' }}>
                <a href="#" style={{ color: 'var(--text-muted)', marginRight: '1rem', fontSize: '0.85rem', fontWeight: 500 }}>Edit</a>
                <a href="#" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 500 }}>Remove</a>
              </td>
            </tr>
            <tr>
              <td>
                <div className="avatar-cell">
                  <Image src="/avatar_male_1775553735186.png" alt="Artist" width={32} height={32} className="small-avatar" />
                  <span style={{ fontWeight: 500 }}>Vikram Singh</span>
                </div>
              </td>
              <td style={{ fontWeight: 600 }}>8%</td>
              <td style={{ color: 'var(--text-muted)' }}>NGO Partnership Grant</td>
              <td style={{ textAlign: 'right' }}>
                <a href="#" style={{ color: 'var(--text-muted)', marginRight: '1rem', fontSize: '0.85rem', fontWeight: 500 }}>Edit</a>
                <a href="#" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 500 }}>Remove</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

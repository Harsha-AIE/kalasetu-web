import { Plus, ShieldAlert, Key, LockKeyhole } from "lucide-react";
import Image from "next/image";

export default function RolesPermissions() {
  const users = [
    { name: "Varun Karthik", email: "varun@kalasetu.com", role: "Super Admin", img: "/avatar_male_1775553735186.png" },
    { name: "Sudeep Raaj", email: "sudeep@kalasetu.com", role: "Super Admin", img: "/avatar_male_1775553735186.png" },
    { name: "Priya Iyer", email: "priya@kalasetu.com", role: "Support", img: "/avatar_female_1775553718955.png" },
    { name: "Ananya Singh", email: "ananya@kalasetu.com", role: "Finance", img: "/avatar_female_1775553718955.png" }
  ];

  return (
    <>
      <header className="admin-header">
        <div className="admin-header-title">
          <h1>User Roles & Permissions</h1>
          <p>Manage team access levels and organizational security settings.</p>
        </div>
        <div className="admin-header-actions">
          <button className="btn-primary"><Plus size={16} /> Invite New Team Member</button>
        </div>
      </header>

      <div style={{ padding: '0.5rem 1rem', border: '1px solid #EAEAEA', borderRadius: 8, display: 'inline-block', marginBottom: '1rem', background: 'white', fontSize: '0.9rem' }}>
        <span style={{ color: 'var(--text-muted)' }}>FILTER:</span> All Roles ▽
      </div>

      <div className="admin-table-card" style={{ marginBottom: '3rem' }}>
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Permissions</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={i}>
                  <td>
                    <div className="avatar-cell">
                      <Image src={u.img} alt={u.name} width={32} height={32} className="small-avatar" />
                      <span style={{ fontWeight: 600 }}>{u.name}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-muted)' }}>{u.email}</td>
                  <td>
                    <select style={{ padding: '0.4rem', border: '1px solid #EAEAEA', borderRadius: 4, background: '#FAFAFA' }} defaultValue={u.role}>
                      <option>{u.role}</option>
                    </select>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.25rem', color: '#FCD34D' }}>
                      <LockKeyhole size={16} /> <ShieldAlert size={16} /> <Key size={16} />
                    </div>
                  </td>
                  <td style={{ textAlign: 'right', fontSize: '0.8rem', fontWeight: 600 }}>
                    <a href="#" style={{ color: 'var(--text-muted)', marginRight: '1rem' }}>EDIT</a>
                    <a href="#" style={{ color: 'var(--text-muted)' }}>REVOKE</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="admin-stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
        <div className="stat-card" style={{ background: '#FAFAFA', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
          <div style={{ color: 'var(--primary)' }}><LockKeyhole size={24} /></div>
          <div>
            <h4 style={{ marginBottom: '0.5rem' }}>Access Review</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>Your next quarterly permissions review is scheduled for October 15th, 2026.</p>
          </div>
        </div>
      </div>
    </>
  );
}

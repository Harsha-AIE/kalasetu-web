import { Download, Filter, FileText } from "lucide-react";

export default function AuditLogs() {
  const logs = [
    { time: "2026-10-24 14:32:01", name: "Varun Karthik", action: "Changed Commission Rate to 12%", ip: "192.168.1.45", status: "SUCCESS" },
    { time: "2026-10-24 13:15:22", name: "Sudeep Raaj", action: "Updated Artisan Profile: 'Rural Weavers'", ip: "103.44.52.10", status: "SUCCESS" },
    { time: "2026-10-24 11:05:45", name: "System", action: "Automatic Backup Completed", ip: "Localhost", status: "SUCCESS" },
    { time: "2026-10-24 09:45:12", name: "Rajesh Kumar", action: "Failed Login Attempt", ip: "45.112.32.88", status: "FAILURE" },
    { time: "2026-10-23 18:20:30", name: "Sonal Gupta", action: "Approved Bulk Listing (45 items)", ip: "122.160.2.15", status: "SUCCESS" },
    { time: "2026-10-23 16:10:05", name: "Varun Karthik", action: "Created New Admin: 'Varun Joshi'", ip: "192.168.1.45", status: "SUCCESS" },
    { time: "2026-10-23 14:05:22", name: "Sudeep Raaj", action: "Unauthorized Export Attempt", ip: "103.44.52.10", status: "FAILURE" }
  ];

  return (
    <>
      <header className="admin-header">
        <div className="admin-header-title">
          <h1>System Audit Logs</h1>
          <p>Monitor all administrative actions and system events within the KalaSetu platform to ensure security and compliance.</p>
        </div>
        <div className="admin-header-actions" style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn-secondary"><FileText size={16} /> Export CSV</button>
          <button className="btn-primary"><Download size={16} /> Download PDF</button>
        </div>
      </header>

      <div className="admin-filter-bar" style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', background: 'white', padding: '1rem', borderRadius: '12px', border: '1px solid #EAEAEA', flexWrap: 'wrap' }}>
        <div className="admin-search" style={{ flex: 1, minWidth: 250 }}>
          <input type="text" placeholder="Search by user, action, or IP address..." style={{ width: '100%', background: '#FAFAFA' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem', background: '#FFFBEB', color: '#D97706', borderRadius: 8, border: '1px solid #FEF3C7', fontWeight: 500, fontSize: '0.9rem' }}>
          Oct 01, 2026 - Oct 31, 2026 ▽
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem', background: '#FAFAFA', border: '1px solid #EAEAEA', borderRadius: 8, color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>
          <Filter size={16} /> All Statuses ▽
        </div>
      </div>

      <div className="admin-table-card">
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>User/Admin Name</th>
                <th>Action Performed</th>
                <th>IP Address</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((L, i) => (
                <tr key={i}>
                  <td style={{ color: 'var(--text-muted)' }}>{L.time}</td>
                  <td style={{ fontWeight: 600 }}>{L.name}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{L.action}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{L.ip}</td>
                  <td>
                    <span className={`status-badge ${L.status === 'SUCCESS' ? 'status-delivered' : 'status-cancelled'}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ fontSize: '0.6rem', marginBottom: '1px' }}>{L.status === 'SUCCESS' ? '✓' : '✖'}</span> {L.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

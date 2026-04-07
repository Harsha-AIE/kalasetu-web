import { Search, Plus } from "lucide-react";

export default function SupportCenter() {
  const tickets = [
    { id: "#TK-1082", initial: "AS", name: "Arjun Singh", category: "Damage", priority: "High", priorityClass: "priority-high", status: "Open", statusClass: "status-open" },
    { id: "#TK-1081", initial: "PS", name: "Priya Sharma", category: "Payment", priority: "Normal", priorityClass: "priority-normal", status: "In Progress", statusClass: "status-progress" },
    { id: "#TK-1080", initial: "VS", name: "Vikram Seth", category: "Shipping", priority: "Normal", priorityClass: "priority-normal", status: "Resolved", statusClass: "status-resolved" },
    { id: "#TK-1079", initial: "AR", name: "Ananya Rao", category: "Authentication", priority: "High", priorityClass: "priority-high", status: "Open", statusClass: "status-open" }
  ];

  return (
    <>
      <header className="admin-header">
        <div className="admin-header-title">
          <h1>Support Center</h1>
          <p>Manage and resolve customer and artist inquiries with premium care.</p>
        </div>
        <div className="admin-header-actions">
          <button className="btn-primary"><Plus size={16} /> Create Ticket</button>
        </div>
      </header>

      <div className="admin-filter-bar" style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', background: 'white', padding: '1rem', borderRadius: '12px', border: '1px solid #EAEAEA' }}>
        <div className="admin-search" style={{ flex: 1 }}>
          <Search size={16} className="admin-search-icon" />
          <input type="text" placeholder="Search by Ticket ID, Customer or Issue..." style={{ width: '100%', background: '#FAFAFA' }} />
        </div>
        <select style={{ padding: '0.6rem 1rem', border: '1px solid #EAEAEA', borderRadius: '8px', background: '#FAFAFA', outline: 'none' }}>
          <option>All Tickets</option>
        </select>
        <select style={{ padding: '0.6rem 1rem', border: '1px solid #EAEAEA', borderRadius: '8px', background: '#FAFAFA', outline: 'none' }}>
          <option>Priority: All</option>
        </select>
      </div>

      <div className="admin-table-card">
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Customer/Artist Name</th>
                <th>Issue Category</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((t, i) => (
                <tr key={i}>
                  <td style={{ color: 'var(--primary)', fontWeight: 600 }}>{t.id}</td>
                  <td>
                    <div className="avatar-cell">
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#FFFBEB', color: 'var(--primary-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: '0.8rem' }}>{t.initial}</div>
                      <span style={{ fontWeight: 600 }}>{t.name}</span>
                    </div>
                  </td>
                  <td><span style={{ padding: '0.2rem 0.6rem', border: '1px solid #EAEAEA', borderRadius: 4, fontSize: '0.8rem', background: '#FAFAFA' }}>{t.category}</span></td>
                  <td><span className={`priority-badge ${t.priorityClass}`}>{t.priority}</span></td>
                  <td><span className={`status-badge ${t.statusClass}`}>{t.status}</span></td>
                  <td><button className="btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>View & Respond</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

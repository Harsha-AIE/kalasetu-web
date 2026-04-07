import Image from "next/image";
import { Filter, FileText, Link as LinkIcon } from "lucide-react";

export default function ArtistApprovals() {
  const approvals = [
    { name: "Arjun Dev", role: "Madhubani Artist", status: "offline", img: "/avatar_male_1775553735186.png" },
    { name: "Priya Sharma", role: "Pattachitra Specialist", status: "online", img: "/avatar_female_1775553718955.png" },
    { name: "Rajesh Kumar", role: "Classical Sculptor", status: "offline", img: "/avatar_male_1775553735186.png" },
    { name: "Ananya Iyer", role: "Miniature Painter", status: "online", img: "/avatar_female_1775553718955.png" },
    { name: "Vikram Singh", role: "Warli Artist", status: "offline", img: "/avatar_male_1775553735186.png" },
    { name: "Sita Devi", role: "Terracotta Artisan", status: "online", img: "/avatar_female_1775553718955.png" },
    { name: "Meera Bai", role: "Phad Painting", status: "online", img: "/avatar_female_1775553718955.png" },
    { name: "Sameer Khan", role: "Bidriware Artist", status: "offline", img: "/avatar_male_1775553735186.png" }
  ];

  return (
    <>
      <header className="admin-header">
        <div className="admin-header-title">
          <h1>Pending Artist Approvals (12)</h1>
          <p>Review and manage new artist applications for the KalaSetu marketplace.</p>
        </div>
        <div className="admin-header-actions">
          <button className="btn-secondary"><Filter size={16} /> Filter</button>
        </div>
      </header>

      <div className="approval-grid">
        {approvals.map((artist, i) => (
          <div className="approval-card" key={i}>
            <div style={{ position: "relative", width: 80, margin: "0 auto 1rem" }}>
              <Image src={artist.img} alt={artist.name} width={80} height={80} className="approval-avatar" style={{ marginBottom: 0 }} />
              <div className={`approval-dot ${artist.status}`}></div>
            </div>
            <div className="approval-name">{artist.name}</div>
            <div className="approval-role">{artist.role}</div>
            <a href="#" className="approval-link"><LinkIcon size={14} /> Portfolio Link</a>
            
            <button className="approval-doc-btn">
              <FileText size={16} /> View KYC Documents
            </button>
            
            <div className="approval-actions">
              <button className="btn-decline">Decline</button>
              <button className="btn-approve">Approve</button>
            </div>
          </div>
        ))}
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        <span>Showing 8 of 12 pending applications</span>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button style={{ padding: '0.25rem 0.75rem', border: '1px solid #EAEAEA', borderRadius: 4, background: '#FFF9E6', color: 'var(--primary-hover)', fontWeight: 600 }}>1</button>
          <button style={{ padding: '0.25rem 0.75rem', border: '1px solid #EAEAEA', borderRadius: 4, background: 'white' }}>2</button>
          <button style={{ padding: '0.25rem 0.75rem', border: '1px solid #EAEAEA', borderRadius: 4, background: 'white' }}>&gt;</button>
        </div>
      </div>
    </>
  );
}

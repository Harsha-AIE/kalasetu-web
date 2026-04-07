"use client";

import React, { useState } from 'react';
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { User, ShieldCheck, LifeBuoy, TrendingUp, Users, ArrowRight, Lock } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleQuickLogin = (role: string) => {
    // We pass the role as a query parameter for this demo
    router.push(`/admin?role=${role}`);
  };

  const handleManualLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "123456") {
      router.push("/admin?role=super");
    } else {
      setError("Incorrect password. Hint: 123456");
    }
  };

  return (
    <main style={{ background: '#FAFAFA', minHeight: '100vh' }}>
      <Navbar />
      
      <div className="container page-container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 className="login-h1" style={{ marginBottom: '1rem', fontFamily: 'var(--font-playfair)' }}>KalaSetu Console</h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>Secure access for Founders, Staff, and Partners</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '3rem', maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* SECTION 1: SUPER ADMINS (Founders) */}
          <section className="admin-section-card" style={{ background: 'white', border: '1px solid #EAEAEA', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
              <div style={{ background: '#FFF9E6', padding: '10px', borderRadius: '12px' }}>
                <ShieldCheck color="var(--primary-hover)" size={24} />
              </div>
              <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Founders</h2>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {["Varun Karthik", "Sudeep Raaj"].map((name) => (
                <button 
                  key={name}
                  onClick={() => handleQuickLogin("super")}
                  className="quick-login-btn"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1.25rem',
                    background: '#FFF9E6',
                    border: '1px solid #FCD34D',
                    borderRadius: '16px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontWeight: 700,
                    fontSize: '1rem',
                    transition: 'all 0.2s',
                    color: '#111'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: 'white', width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <User size={18} color="var(--primary-hover)" />
                    </div>
                    {name}
                  </div>
                  <ArrowRight size={18} />
                </button>
              ))}
            </div>
          </section>

          {/* SECTION 2: STAFF & OPERATIONS */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* SUPPORT TEAM */}
            <div className="admin-section-card" style={{ background: 'white', border: '1px solid #EAEAEA' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <LifeBuoy color="#3B82F6" size={20} />
                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Support Desk</h3>
              </div>
              <div className="support-grid">
                {[1, 2, 3, 4].map(id => (
                  <button 
                    key={id}
                    onClick={() => handleQuickLogin("support")}
                    style={{
                      padding: '0.75rem',
                      background: '#F0F7FF',
                      border: '1px solid #BFDBFE',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      color: '#1E40AF'
                    }}
                  >
                    Support {id}
                  </button>
                ))}
              </div>
            </div>

            {/* MARKETING TEAM */}
            <div className="admin-section-card" style={{ background: 'white', border: '1px solid #EAEAEA' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <TrendingUp color="#10B981" size={20} />
                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Marketing & Sales</h3>
              </div>
              <div className="marketing-flex">
                <button 
                  onClick={() => handleQuickLogin("marketing")}
                  style={{
                    flex: 1,
                    padding: '0.75rem',
                    background: '#ECFDF5',
                    border: '1px solid #A7F3D0',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: '#065F46',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}
                >
                  Marketing Hub
                </button>
                <button 
                  onClick={() => handleQuickLogin("marketing")}
                  style={{
                    flex: 1,
                    padding: '0.75rem',
                    background: '#ECFDF5',
                    border: '1px solid #A7F3D0',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: '#065F46'
                  }}
                >
                  Sales portal
                </button>
              </div>
            </div>

             {/* EMPLOYEES / APPROVALS */}
             <div className="admin-section-card" style={{ background: 'white', border: '1px solid #EAEAEA' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <Users color="#8B5CF6" size={20} />
                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Employee Portal</h3>
              </div>
              <button 
                onClick={() => handleQuickLogin("employee")}
                style={{
                  width: '100%',
                  padding: '1rem',
                  background: '#F5F3FF',
                  border: '1px solid #DDD6FE',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  color: '#5B21B6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
              >
                Launch Operations
                <ArrowRight size={16} />
              </button>
            </div>

          </section>
        </div>

        <div style={{ marginTop: '5rem', maxWidth: '400px', margin: '5rem auto 0', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>OR LOGIN MANUALLY</p>
          <form onSubmit={handleManualLogin} style={{ position: 'relative' }}>
             <input 
               type="password" 
               placeholder="Enter Portal Password" 
               value={password}
               onChange={(e) => setPassword(e.target.value)}
               style={{ 
                 width: '100%', 
                 padding: '1rem 3rem 1rem 1.25rem', 
                 borderRadius: '12px', 
                 border: '1px solid #EAEAEA', 
                 fontSize: '1rem',
                 outline: 'none',
                 boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
               }} 
             />
             <Lock size={18} color="#CCC" style={{ position: 'absolute', right: '1.25rem', top: '50%', transform: 'translateY(-50%)' }} />
             {error && <p style={{ color: '#EF4444', fontSize: '0.85rem', marginTop: '0.5rem' }}>{error}</p>}
             <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '1rem', justifyContent: 'center' }}>Enter Console</button>
          </form>
          <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: '#BBB' }}>Hint: 123456</p>
        </div>

      </div>

      <Footer />

      <style jsx>{`
        .quick-login-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(251, 191, 36, 0.2);
          background: #FFFCEB;
        }
        .support-grid { grid-template-columns: 1fr 1fr; display: grid; gap: 0.75rem; }
        .marketing-flex { display: flex; gap: 0.75rem; }
        .login-h1 { font-size: 3rem; }
        .admin-section-card { padding: 2.5rem; border-radius: 24px; }
        
        @media (max-width: 600px) {
          .support-grid { grid-template-columns: 1fr !important; }
          .marketing-flex { flex-direction: column !important; }
          .login-h1 { font-size: 2.25rem !important; }
          .admin-section-card { padding: 1.5rem !important; border-radius: 16px !important; }
        }
      `}</style>
    </main>
  );
}

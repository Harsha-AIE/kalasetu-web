"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <nav className="navbar container" style={{
      position: 'relative',
      background: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 2rem',
      height: '80px',
      borderBottom: '1px solid #f0f0f0'
    }}>
      <div className="brand" style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', height: '100%', textDecoration: 'none', color: 'inherit' }}>
          <Image
            src="/Kalasetu_NObg.png"
            alt="KalaSetu Co Logo"
            width={200}
            height={100}
            style={{ objectFit: 'contain', maxHeight: '100%' }}
            priority
            quality={80}
          />
        </Link>
      </div>
      <div className="nav-links">
        <Link href="/artists">Artists</Link>
        <Link href="/marketplace">Marketplace</Link>
        <Link href="/about">About</Link>
        <Link href="/community">Community</Link>
      </div>
      <div className="nav-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button className="btn-primary desktop-btn">Join Waitlist</button>
        <button 
          className="mobile-menu-btn" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', display: 'none' }}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu" style={{
          position: 'absolute',
          top: '80px',
          left: 0,
          width: '100%',
          background: 'white',
          padding: '1.5rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          borderBottom: '1px solid #f0f0f0',
          boxShadow: '0 10px 20px rgba(0,0,0,0.05)',
          zIndex: 100
        }}>
          <Link href="/artists" onClick={() => setIsMobileMenuOpen(false)}>Artists</Link>
          <Link href="/marketplace" onClick={() => setIsMobileMenuOpen(false)}>Marketplace</Link>
          <Link href="/about" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          <Link href="/community" onClick={() => setIsMobileMenuOpen(false)}>Community</Link>
          <button className="btn-primary" style={{ marginTop: '0.5rem' }}>Join Waitlist</button>
        </div>
      )}

      <style jsx>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .desktop-btn { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}

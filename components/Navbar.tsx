"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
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
            width={180}
            height={200}
            style={{ objectFit: 'contain', maxHeight: '200px' }}
            priority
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
        <button className="btn-primary">Join Waitlist</button>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
        }
      `}</style>
    </nav>
  );
}

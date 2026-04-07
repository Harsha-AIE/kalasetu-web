import Link from "next/link";
import Image from "next/image";
import { IndianRupee } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer" style={{ padding: '4rem 2rem', background: 'white', borderTop: '1px solid #EAEAEA' }}>
      <div className="footer-content container" style={{ display: 'flex', justifyContent: 'space-between', gap: '3rem', flexWrap: 'wrap' }}>
        <div className="footer-brand" style={{ flex: 1, minWidth: '250px' }}>
          <div className="brand" style={{ marginBottom: '1.5rem', height: '60px', display: 'flex', alignItems: 'center' }}>
            <Image src="/Kalasetu_NObg.png" alt="KalaSetu Co Logo" width={200} height={100} style={{ objectFit: 'contain', maxHeight: '100%' }} />
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, maxWidth: '300px' }}>
            The National Digital Art Marketplace for Indian Artisans. Bridging tradition and technology at kalasetuco.com.
          </p>
        </div>

        <div className="footer-links-group" style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>
          <div>
            <h4 style={{ marginBottom: '1.25rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: 1 }}>Explore</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
              <Link href="/artists">Artists</Link>
              <Link href="/marketplace">Marketplace</Link>
              <Link href="/about">Our Story</Link>
              <Link href="/community">Join Community</Link>
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.25rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: 1 }}>Policy</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms">Terms of Service</Link>
              <Link href="/cookie">Cookie Policy</Link>
              <Link href="/contact">Contact Us</Link>
            </div>
          </div>
        </div>

        <div className="footer-socials" style={{ minWidth: '200px' }}>
          <h4 style={{ marginBottom: '1.25rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: 1 }}>Follow Us</h4>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <a href="https://instagram.com/KalasetuCo" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: '#1B1B1B', fontWeight: 600 }}>
              <div className="social-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </div>
              <span style={{ fontSize: '0.95rem' }}>@KalasetuCo</span>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom container" style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid #F5F5F5', textAlign: 'center', color: '#999', fontSize: '0.85rem' }}>
        &copy; 2026 KalaSetu Co. All rights reserved. Crafted with passion for Indian artisans at kalasetuco.com.
      </div>
    </footer>
  );
}

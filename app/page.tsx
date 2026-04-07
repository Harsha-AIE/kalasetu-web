import Image from "next/image";
import Link from "next/link";
import { Hand, ShieldCheck, IndianRupee } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>
      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero">
        <Image 
          src="/hero_background_1775553703230.png" 
          alt="Traditional Indian Art Background" 
          fill
          className="hero-bg"
          priority
          quality={85}
        />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <h1>
            A National Digital Art <br />
            <span>Marketplace</span> for India
          </h1>
          <p>
            Empowering Indian artists to showcase and sell their traditional and 
            modern digital creations to the world.
          </p>
          
          <form className="waitlist-form">
            <input type="email" placeholder="Enter your email address" required />
            <button type="submit" className="btn-primary">Join Waitlist</button>
          </form>
          <p className="waitlist-hint">Join 5,000+ artists already on the list.</p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features container">
        <h2>Why Choose KalaSetu Co?</h2>
        <p>Building the future of Indian art commerce with a focus on artist prosperity and platform integrity.</p>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <Hand size={24} />
            </div>
            <h3>Direct to Buyers</h3>
            <p>Connect directly with art enthusiasts across the nation. Skip the intermediaries and keep more of what you earn.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <ShieldCheck size={24} />
            </div>
            <h3>Platform Security</h3>
            <p>Advanced technology to protect your digital ownership and copyright, ensuring your legacy is secure.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <IndianRupee size={24} />
            </div>
            <h3>Zero Listing Fees</h3>
            <p>Focus on your craft while we eliminate the burden of initial costs. We only succeed when you succeed.</p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="features container" style={{ background: 'var(--card-bg)', borderRadius: 24, marginBottom: '6rem', padding: '4rem 2rem' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>How KalaSetu Co Works</h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: 600, margin: '0 auto 4rem' }}>A seamless journey from discovering traditional masterpieces to owning a piece of history.</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', textAlign: 'left' }}>
          <div style={{ padding: '2rem', border: '1px solid #EAEAEA', borderRadius: 16 }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#EAEAEA', marginBottom: '1rem', fontFamily: 'var(--font-playfair)' }}>01</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Discover Artists</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>Browse portfolios from thousands of verified traditional Indian artisans. Filter by age-old styles such as Madhubani, Pattachitra, and Tanjore.</p>
          </div>
          <div style={{ padding: '2rem', border: '1px solid #EAEAEA', borderRadius: 16 }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#EAEAEA', marginBottom: '1rem', fontFamily: 'var(--font-playfair)' }}>02</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Secure Escrow</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>Buy with complete peace of mind. Your funds are held securely in escrow until you approve the safe physical delivery of your artifact.</p>
          </div>
          <div style={{ padding: '2rem', border: '1px solid #EAEAEA', borderRadius: 16 }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#EAEAEA', marginBottom: '1rem', fontFamily: 'var(--font-playfair)' }}>03</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Empower Creators</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>Since KalaSetu Co charges 0% listing fees for artisans, your purchase directly contributes to sustaining these historical crafts and the artist's livelihood.</p>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner">
        <div className="container">
          <h2>Be the First to Know</h2>
          <p>Join our exclusive waitlist for early access and special founding artist benefits as we bridge the gap between tradition and technology.</p>
          
          <form className="waitlist-form" style={{ marginTop: "2rem" }}>
            <input type="email" placeholder="Your best email" required />
            <button type="submit" className="btn-primary">Secure Your Spot</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </main>
  );
}

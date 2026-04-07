import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Users, MessageSquare, IndianRupee, Globe } from "lucide-react";

export default function CommunityPage() {
  return (
    <main>
      <Navbar />
      <header className="container" style={{ padding: '6rem 0 3rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontFamily: 'var(--font-playfair)' }}>Community</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '700px' }}>
          Connect with 50,000+ Indian artisans, collectors, and art historians.
        </p>
      </header>

      <section className="container" style={{ marginBottom: '6rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div className="feature-card" style={{ padding: '3rem', background: '#FAFAFA', border: '1px dashed var(--primary)' }}>
            <MessageSquare size={48} color="var(--primary)" style={{ marginBottom: '1.5rem' }} />
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'var(--font-playfair)' }}>Artisan Forums</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '2rem' }}>
              Deep dive into historical techniques, share your process, and learn from the masters of Indian traditional art.
            </p>
            <button className="btn-primary" style={{ width: '100%' }}>Join the Conversation</button>
          </div>
          
          <div className="feature-card" style={{ padding: '3rem', background: '#FAFAFA', border: '1px dashed var(--primary)' }}>
            <Globe size={48} color="var(--primary)" style={{ marginBottom: '1.5rem' }} />
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'var(--font-playfair)' }}>Regional Hubs</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '2rem' }}>
              Connect with local art guilds and cooperatives from across India's 28 states and 8 union territories.
            </p>
            <button className="btn-primary" style={{ width: '100%' }}>Explore Regions</button>
          </div>
        </div>
      </section>

      <section className="container" style={{ marginBottom: '6rem' }}>
        <div style={{ background: 'var(--primary)', padding: '4rem', borderRadius: '32px', color: '#111', textAlign: 'center' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem', fontFamily: 'var(--font-playfair)' }}>Share Your Masterpiece</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '2.5rem', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
            Tag us with #KalaSetuArt for a chance to be featured on our national gallery.
          </p>
          <button className="btn-secondary" style={{ padding: '0.75rem 2.5rem', background: 'white', color: '#111', border: 'none' }}>Upload Artwork</button>
        </div>
      </section>
      <Footer />
    </main>
  );
}

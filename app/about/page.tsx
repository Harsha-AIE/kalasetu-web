import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Image from "next/image";
import { Award, Briefcase, Globe, Heart, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <header className="container" style={{ padding: '6rem 0 3rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-playfair)' }}>Our Story</h1>
        <p style={{ fontSize: '1.5rem', color: 'var(--text-muted)', maxWidth: '800px', lineHeight: 1.6 }}>
          KalaSetu Co is more than just a marketplace. It's a digital bridge connecting India's historic past with its vibrant future.
        </p>
      </header>

      <section className="container" style={{ marginBottom: '6rem' }}>
        <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-playfair)' }}>Mission & Vision</h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '2rem' }}>
              We believe that traditional Indian art is a national treasure that must be preserved, promoted, and protected.
              Our mission is to empower rural and urban artisans by providing them a national platform, fair compensation, and true digital ownership.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div>
                <Award size={32} color="var(--primary-hover)" />
                <h4 style={{ margin: '1rem 0 0.5rem' }}>Authentic Only</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Every piece is verified for craftsmanship and historical style.</p>
              </div>
              <div>
                <Heart size={32} color="var(--primary-hover)" />
                <h4 style={{ margin: '1rem 0 0.5rem' }}>Artists First</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Zero listing fees, ensuring artisans keep the maximum share of sales.</p>
              </div>
            </div>
          </div>
          <div style={{ position: 'relative', height: '500px', borderRadius: '24px', overflow: 'hidden' }}>
            <Image src="/hero_background_1775553703230.png" alt="Artisan working" fill style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: '4rem 1rem', background: '#FAFAFA', borderRadius: '32px', marginBottom: '6rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem', fontFamily: 'var(--font-playfair)' }}>Meet Our Founders</h2>
        <div className="founders-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
          {[
            { name: "Varun Karthik" },
            { name: "Sudeep Raaj" }
          ].map((founder, i) => (
            <div key={i} className="feature-card" style={{ textAlign: 'center', background: 'white' }}>
              <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: '#F0F0F0', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '2rem', fontWeight: 800 }}>
                <Users size={48} style={{ margin: '0 auto' }} />
              </div>
              <h3>{founder.name}</h3>
              {/* <p style={{ color: 'var(--primary-hover)', fontWeight: 600 }}>{founder.role}</p> */}
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}

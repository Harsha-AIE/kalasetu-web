import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Image from "next/image";
import Link from "next/link";
import { Users, Star, MapPin } from "lucide-react";

export default function ArtistsPage() {
  const artists = [
    { id: "rajesh-kumar", name: "Rajesh Kumar", craft: "Madhubani Painting", region: "Bihar", rating: 4.9, images: ["/artist_rajesh_kumar.png"] },
    { id: "priya-lakshmi", name: "Priya Lakshmi", craft: "Tanjore Art", region: "Tamil Nadu", rating: 5.0, images: ["/artist_priya_lakshmi.png"] },
    { id: "amitav-ghosh", name: "Amitav Ghosh", craft: "Pattachitra", region: "Odisha", rating: 4.8, images: ["/artist_amitav_ghosh.png"] },
    { id: "sunita-verma", name: "Sunita Verma", craft: "Warli Art", region: "Maharashtra", rating: 4.7, images: ["/artist_sunita_verma.png"] },
  ];

  return (
    <main>
      <Navbar />
      <header className="page-header container" style={{ padding: '6rem 0 3rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontFamily: 'var(--font-playfair)' }}>Our Artists</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '700px' }}>
          Meet the master artisans who keep India's rich cultural heritage alive through their extraordinary craftsmanship.
        </p>
      </header>

      <section className="container" style={{ marginBottom: '6rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
          {artists.map((artist, i) => (
            <Link key={i} href={`/artists/${artist.id}`} style={{ textDecoration: 'none' }}>
              <div className="feature-card" style={{ padding: 0, overflow: 'hidden', textAlign: 'left' }}>
                <div style={{ position: 'relative', height: '250px' }}>
                  <Image src={artist.images[0]} alt={artist.name} fill style={{ objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <h3 style={{ margin: 0 }}>{artist.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#FFF9E6', padding: '2px 8px', borderRadius: '12px', fontSize: '0.85rem' }}>
                      <Star size={14} fill="var(--primary)" color="var(--primary)" />
                      {artist.rating}
                    </div>
                  </div>
                  <p style={{ color: 'var(--primary-hover)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '1rem' }}>{artist.craft}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    <MapPin size={16} />
                    {artist.region}, India
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}

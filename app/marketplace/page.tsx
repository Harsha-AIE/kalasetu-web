import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Image from "next/image";
import Link from "next/link";
import { Filter, ShoppingCart, Star, IndianRupee } from "lucide-react";

export default function MarketplacePage() {
  const items = [
    { id: "gilded-pattachitra", title: "Gilded Pattachitra", artist: "Amitav Ghosh", price: "₹45,000", rating: 4.8, images: ["/product_pattachitra_mural.png"] },
    { id: "madhubani-tree", title: "Madhubani Tree of Life", artist: "Rajesh Kumar", price: "₹28,500", rating: 4.9, images: ["/product_madhubani_tree.png"] },
    { id: "tanjore-gold", title: "Tanjore Gold Mural", artist: "Priya Lakshmi", price: "₹1,12,000", rating: 5.0, images: ["/product_tanjore_mural.png"] },
    { id: "warli-village", title: "Warli Village Life", artist: "Sunita Verma", price: "₹12,400", rating: 4.7, images: ["/product_warli_mural.png"] },
  ];

  return (
    <main>
      <Navbar />
      <header className="container" style={{ padding: '6rem 0 3rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontFamily: 'var(--font-playfair)' }}>Marketplace</h1>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: 0 }}>
            Discover and own authentic Indian traditional art pieces.
          </p>
          <button className="btn-secondary">
            <Filter size={18} />
            Filters
          </button>
        </div>
      </header>

      <section className="container" style={{ marginBottom: '6rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
          {items.map((item, i) => (
            <Link key={i} href={`/marketplace/${item.id}`} style={{ textDecoration: 'none' }}>
              <div className="feature-card" style={{ padding: 0, overflow: 'hidden', textAlign: 'left', cursor: 'pointer' }}>
                 <div style={{ position: 'relative', height: '280px' }}>
                  <Image src={item.images[0]} alt={item.title} fill style={{ objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem', color: 'var(--text-main)' }}>{item.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>By {item.artist}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>{item.price}</span>
                    <button className="btn-primary" style={{ padding: '8px' }}>
                      <ShoppingCart size={18} />
                    </button>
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

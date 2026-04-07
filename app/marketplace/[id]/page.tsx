import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Image from "next/image";
import { Star, IndianRupee, ShoppingCart, ShieldCheck, Truck, RotateCcw } from "lucide-react";

export default async function MarketplaceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // Mock database
  const products: Record<string, any> = {
    "gilded-pattachitra": {
      title: "Gilded Pattachitra Mural",
      artist: "Amitav Ghosh",
      price: "₹45,000",
      rating: 4.8,
      category: "Wall Decor",
      dimensions: "24 x 36 inches",
      material: "Hand-processed Cloth, Gold Leaf",
      description: "This exquisite Pattachitra mural depicts the divine 'Rasalila' (dance of soul). Hand-painted on traditionally prepared cloth using natural mineral pigments and finished with 24K gold foil accents. Every line is hand-drawn with a squirrel hair brush, representing 3 months of dedicated craftsmanship.",
      image: "/product_pattachitra_mural.png"
    },
    "madhubani-tree": {
      title: "Madhubani Tree of Life",
      artist: "Rajesh Kumar",
      price: "₹28,500",
      rating: 4.9,
      category: "Canvas Painting",
      dimensions: "18 x 24 inches",
      material: "Handmade Paper, Natural Dyes",
      description: "A vibrant Godhna-style Madhubani painting representing the eternal cycle of existence. The use of repetitive geometric patterns and symbolic flora depicts the deep connection between rural Indian life and ancestral nature spirits.",
      image: "/product_madhubani_tree.png"
    },
    "tanjore-gold": {
      title: "Tanjore Gold Mural",
      artist: "Priya Lakshmi",
      price: "₹1,12,000",
      rating: 5.0,
      category: "Religious Art",
      dimensions: "30 x 40 inches",
      material: "Teak Wood, Gold Leaf, Gemstones",
      description: "A monumental Tanjore iconographic masterpiece. Featuring high-relief Gesso work, pure 22K gold foil, and authentic Jaipur semi-precious stones. This heirloom-quality piece is framed in seasoned Teak wood.",
      image: "/product_tanjore_mural.png"
    },
    "warli-village": {
      title: "Warli Village Life",
      artist: "Sunita Verma",
      price: "₹12,400",
      rating: 4.7,
      category: "Tribal Decor",
      dimensions: "12 x 24 inches",
      material: "Cotton Cloth, Rice Paste",
      description: "An authentic Warli mural depicting the 'Tarpa Dance' and daily harvest scene. Painted using time-honored techniques where white rice paste is applied to a red ochre (Geru) background.",
      image: "/product_warli_mural.png"
    }
  };

  const product = products[id] || products["gilded-pattachitra"];

  return (
    <main>
      <Navbar />
      <div className="container" style={{ padding: '8rem 2rem 6rem' }}>
        <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '5rem', alignItems: 'start' }}>
          
          <div className="product-image-container">
            <div style={{ position: 'relative', height: '700px', borderRadius: '4px', overflow: 'hidden', border: '1px solid #EAEAEA' }}>
              <Image src={product.image} alt={product.title} fill style={{ objectFit: 'cover' }} />
            </div>
            
            <section style={{ marginTop: '4rem' }}>
               <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', fontFamily: 'var(--font-playfair)' }}>Product Narrative</h2>
               <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '2rem' }}>
                  {product.description}
               </p>
               
               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', background: '#FAFAFA', padding: '2.5rem', borderRadius: '20px' }}>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: '0.5rem' }}>Dimensions</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>{product.dimensions}</span>
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: '0.5rem' }}>Materials</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>{product.material}</span>
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: '0.5rem' }}>Category</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>{product.category}</span>
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: '0.5rem' }}>Authenticity</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#10B981' }}>100% Certified Original</span>
                  </div>
               </div>
            </section>
          </div>

          <aside className="sticky-sidebar" style={{ position: 'sticky', top: '100px' }}>
             <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '0.5rem' }}>Mastercrafted by <span style={{ color: 'var(--primary-hover)', fontWeight: 700 }}>{product.artist}</span></p>
             <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem', lineHeight: 1.1, fontFamily: 'var(--font-playfair)' }}>{product.title}</h1>
             
             <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
               {product.price}
               <span style={{ fontSize: '1rem', color: '#10B981', fontWeight: 600, background: '#ECFDF5', padding: '4px 12px', borderRadius: '20px' }}>Available Now</span>
             </div>

             <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '3rem' }}>
                <button className="btn-primary" style={{ padding: '1.5rem', fontSize: '1.2rem', justifyContent: 'center', borderRadius: '12px' }}>
                   Acquire Artwork
                   <ShoppingCart size={20} />
                </button>
                <button className="btn-secondary" style={{ padding: '1.5rem', fontSize: '1.2rem', justifyContent: 'center', borderRadius: '12px' }}>
                   Inquire for Commission
                </button>
             </div>

             <div style={{ borderTop: '1px solid #EAEAEA', paddingTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <ShieldCheck color="#10B981" />
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1rem' }}>KalaSetu Certified</h4>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Verified heritage techniques & physical inspection.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <Truck color="#3B82F6" />
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1rem' }}>Secure Artifact Shipping</h4>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Insured national delivery within 14-21 days.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <RotateCcw color="#D97706" />
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1rem' }}>Escrow Guarantee</h4>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Funds released to artisan only upon your approval.</p>
                  </div>
                </div>
             </div>
          </aside>

        </div>
      </div>
      <Footer />
    </main>
  );
}

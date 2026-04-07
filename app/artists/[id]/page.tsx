import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Image from "next/image";
import { Star, MapPin, Award, Calendar, BookOpen } from "lucide-react";

export default async function ArtistDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // Mock database
  const artists: Record<string, any> = {
    "rajesh-kumar": { 
      name: "Rajesh Kumar", 
      craft: "Madhubani Painting", 
      region: "Bihar", 
      rating: 4.9, 
      experience: "25+ Years",
      awards: ["National Handicraft Award 2018", "Bihar State Award 2014"],
      bio: "Rajesh is a master of the Madhubani style, specializing in the 'Kachni' (hatching) and 'Bharni' (shading) techniques. His work often depicts scenes from the Ramayana and rural village life, using natural dyes derived from plants and minerals.",
      image: "/artist_rajesh_kumar.png"
    },
    "priya-lakshmi": { 
      name: "Priya Lakshmi", 
      craft: "Tanjore Art", 
      region: "Tamil Nadu", 
      rating: 5.0, 
      experience: "18 Years",
      awards: ["South Indian Art Excellence 2021"],
      bio: "Priya carries forward the rich tradition of Thanjavur painting. Her pieces are known for their intricate gold leaf work and use of semi-precious stones. She specializes in classical iconographic portrayals of Hindu deities.",
      image: "/artist_priya_lakshmi.png"
    },
    "amitav-ghosh": { 
      name: "Amitav Ghosh", 
      craft: "Pattachitra", 
      region: "Odisha", 
      rating: 4.8, 
      experience: "30+ Years",
      awards: ["Master Craftsman 2010"],
      bio: "Amitav is an expert in Pattachitra, the ancient cloth-based scroll painting from Odisha. He prepares his own 'Patta' using tamarind seeds and chalk. His mastery over fine lines and natural colors is celebrated globally.",
      image: "/artist_amitav_ghosh.png"
    },
    "sunita-verma": { 
      name: "Sunita Verma", 
      craft: "Warli Art", 
      region: "Maharashtra", 
      rating: 4.7, 
      experience: "12 Years",
      awards: ["Tribal Art Innovation Award"],
      bio: "Sunita brings a contemporary touch to the tribal Warli art of Maharashtra. Her paintings use basic geometric shapes to represent the harmony between humans and nature. She has worked extensively on mural projects for public spaces.",
      image: "/artist_sunita_verma.png"
    }
  };

  const artist = artists[id] || artists["rajesh-kumar"];

  return (
    <main>
      <Navbar />
      <div className="container" style={{ padding: '8rem 2rem 6rem' }}>
        <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
          
          <div className="sticky-sidebar" style={{ position: 'sticky', top: '100px' }}>
            <div style={{ position: 'relative', height: '600px', borderRadius: '32px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
              <Image src={artist.image} alt={artist.name} fill style={{ objectFit: 'cover' }} />
            </div>
          </div>

          <div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: '#FFF9E6', padding: '6px 16px', borderRadius: '20px', color: 'var(--primary-hover)', fontWeight: 700, fontSize: '0.9rem' }}>
                  {artist.craft}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.95rem', fontWeight: 600 }}>
                  <Star size={16} fill="var(--primary)" color="var(--primary)" />
                  {artist.rating} (Verified Artist)
                </div>
             </div>

             <h1 style={{ fontSize: '4rem', marginBottom: '1rem', fontFamily: 'var(--font-playfair)' }}>{artist.name}</h1>
             
             <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={20} />
                  {artist.region}, India
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={20} />
                  {artist.experience} Experience
                </div>
             </div>

             <section style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '1.75rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                   <BookOpen size={24} color="var(--primary)" />
                   The Artisan's Journey
                </h2>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.8 }}>
                  {artist.bio}
                </p>
             </section>

             <section style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '1.75rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                   <Award size={24} color="var(--primary)" />
                   Recognitions & Awards
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                   {artist.awards.map((award: string, i: number) => (
                      <div key={i} style={{ background: 'white', border: '1px solid #EAEAEA', padding: '0.75rem 1.25rem', borderRadius: '12px', fontSize: '1rem', fontWeight: 500 }}>
                        {award}
                      </div>
                   ))}
                </div>
             </section>

             <div style={{ display: 'flex', gap: '1.5rem', marginTop: '4rem' }}>
                <button className="btn-primary" style={{ padding: '1.25rem 3rem', fontSize: '1.1rem' }}>Commission a Work</button>
                <button className="btn-secondary" style={{ padding: '1.25rem 3rem', fontSize: '1.1rem' }}>View Collection</button>
             </div>
          </div>

        </div>
      </div>
      <Footer />
    </main>
  );
}

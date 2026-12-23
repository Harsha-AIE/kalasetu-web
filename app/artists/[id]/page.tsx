import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { Star, MapPin, Award, Calendar, BookOpen } from "lucide-react";
import { resolveMediaUrl } from "../../../lib/adminApi";

interface ArtistPassport {
  id: string;
  slug: string;
  name: string;
  avatarUrl?: string | null;
  artForm?: string | null;
  artFormStyle?: string | null;
  district?: string | null;
  village?: string | null;
  state?: string | null;
  practisingSince?: number | null;
  yearsPractising?: number | null;
  bio?: string | null;
  quote?: string | null;
  coverUrl?: string | null;
  awards?: string[];
  stats?: { works: number; rating: number; reviewCount: number };
}

interface ArtworkCard {
  id: string;
  title: string;
  imageUrl?: string | null;
  pricing?: { buyerPrice?: number };
}

interface ArtistPublicProfile {
  artist: ArtistPassport;
  works: ArtworkCard[];
  reviewSummary?: { average?: number; count?: number };
}

export default async function ArtistDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const base = (process.env.NEXT_PUBLIC_API_URL || "https://kalasetu-mobile-backend-uvcx.vercel.app").replace(/\/+$/, "");
  let profile: ArtistPublicProfile | null = null;
  try {
    const res = await fetch(`${base}/api/v1/public/artists/${encodeURIComponent(id)}`);
    if (res.ok) profile = (await res.json()) as ArtistPublicProfile;
  } catch {
    profile = null;
  }

  if (!profile || !profile.artist) {
    return (
      <main>
        <Navbar />
        <div className="container page-container">
          <h1>Artist not found</h1>
          <p style={{ color: "var(--text-muted)" }}>
            This artist is no longer available, or the marketplace API could not be reached.
          </p>
        </div>
        <Footer />
      </main>
    );
  }

  const artist = profile.artist;
  const works = profile.works ?? [];
  const craft = [artist.artForm, artist.artFormStyle].filter(Boolean).join(" · ") || "Artist";
  const rating = profile.reviewSummary?.average ?? artist.stats?.rating ?? 0;
  const experience = artist.yearsPractising ? `${artist.yearsPractising} Years` : "—";
  const awards = artist.awards ?? [];
  const cover = artist.coverUrl || artist.avatarUrl;

  return (
    <main>
      <Navbar />
      <div className="container page-container">
        <div className="responsive-grid two-column">
          <div className="sticky-sidebar">
            <div className="hero-image-tall">
              {cover ? <img src={resolveMediaUrl(cover)} alt={artist.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : null}
            </div>
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
              <div style={{ background: "#FFF9E6", padding: "6px 16px", borderRadius: "20px", color: "var(--primary-hover)", fontWeight: 700, fontSize: "0.9rem" }}>
                {craft}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.95rem", fontWeight: 600 }}>
                <Star size={16} fill="var(--primary)" color="var(--primary)" />
                {rating.toFixed(1)} (Verified Artist)
              </div>
            </div>

            <h1 style={{ marginBottom: "1rem", fontFamily: "var(--font-playfair)" }}>{artist.name}</h1>

            <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", color: "var(--text-muted)", marginBottom: "3rem", fontSize: "1.1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <MapPin size={20} />
                {[artist.district || artist.village, artist.state].filter(Boolean).join(", ") || "India"}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Calendar size={20} />
                {experience} Experience
              </div>
            </div>

            {artist.bio ? (
              <section style={{ marginBottom: "3rem" }}>
                <h2 style={{ fontSize: "1.75rem", marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <BookOpen size={24} color="var(--primary)" />
                  The Artisan&apos;s Journey
                </h2>
                <p style={{ fontSize: "1.2rem", color: "var(--text-muted)", lineHeight: 1.8 }}>{artist.bio}</p>
              </section>
            ) : null}

            {awards.length ? (
              <section style={{ marginBottom: "3rem" }}>
                <h2 style={{ fontSize: "1.75rem", marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <Award size={24} color="var(--primary)" />
                  Recognitions &amp; Awards
                </h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
                  {awards.map((award, i) => (
                    <div key={i} style={{ background: "white", border: "1px solid #EAEAEA", padding: "0.75rem 1.25rem", borderRadius: "12px", fontSize: "1rem", fontWeight: 500 }}>
                      {award}
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {works.length ? (
              <section style={{ marginBottom: "3rem" }}>
                <h2 style={{ fontSize: "1.75rem", marginBottom: "1.25rem" }}>Collection</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "1rem" }}>
                  {works.map((w) => (
                    <div key={w.id} style={{ border: "1px solid #EAEAEA", borderRadius: "12px", overflow: "hidden", background: "white" }}>
                      {w.imageUrl ? <img src={resolveMediaUrl(w.imageUrl)} alt={w.title} style={{ width: "100%", height: 160, objectFit: "cover" }} /> : null}
                      <div style={{ padding: "0.75rem" }}>
                        <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>{w.title}</div>
                        {w.pricing?.buyerPrice ? <div style={{ fontSize: "0.85rem", color: "var(--primary-hover)", fontWeight: 700 }}>₹{w.pricing.buyerPrice.toLocaleString("en-IN")}</div> : null}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}

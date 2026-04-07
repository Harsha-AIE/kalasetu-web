import Link from "next/link";
export default function PrivacyPolicy() {
  return (
    <main style={{ padding: "8rem 2rem", maxWidth: 800, margin: "0 auto" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "2rem" }}>Privacy Policy</h1>
      <div style={{ color: "var(--text-muted)", lineHeight: 1.8 }}>
        <p style={{ marginBottom: "1rem" }}>Last updated: October 2026</p>
        <h3 style={{ color: "black", marginTop: "2rem", marginBottom: "1rem" }}>1. Information We Collect</h3>
        <p style={{ marginBottom: "1rem" }}>At KalaSetu Co, we collect information you provide directly to us, such as your name, email, and artist KYC documents to ensure platform security.</p>
        <h3 style={{ color: "black", marginTop: "2rem", marginBottom: "1rem" }}>2. How We Use Your Information</h3>
        <p style={{ marginBottom: "1rem" }}>We use the information to manage your artist profile, facilitate escrow payments, and enforce zero listing fee structures safely.</p>
      </div>
      <div style={{ marginTop: '3rem' }}><Link href="/" style={{ color: 'var(--primary)' }}>&larr; Back to Home</Link></div>
    </main>
  );
}

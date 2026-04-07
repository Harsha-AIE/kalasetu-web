import Link from "next/link";
export default function CookiePolicy() {
  return (
    <main style={{ padding: "8rem 2rem", maxWidth: 800, margin: "0 auto" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "2rem" }}>Cookie Policy</h1>
      <div style={{ color: "var(--text-muted)", lineHeight: 1.8 }}>
        <p style={{ marginBottom: "1rem" }}>We use essentially only what's needed.</p>
        <p style={{ marginBottom: "1rem" }}>KalaSetu Co uses cookies to maintain your login session for the admin panel and track site analytics securely.</p>
      </div>
      <div style={{ marginTop: '3rem' }}><Link href="/" style={{ color: 'var(--primary)' }}>&larr; Back to Home</Link></div>
    </main>
  );
}

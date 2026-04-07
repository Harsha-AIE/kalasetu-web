import Link from "next/link";
export default function Terms() {
  return (
    <main style={{ padding: "8rem 2rem", maxWidth: 800, margin: "0 auto" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "2rem" }}>Terms of Service</h1>
      <div style={{ color: "var(--text-muted)", lineHeight: 1.8 }}>
        <p style={{ marginBottom: "1rem" }}>Welcome to KalaSetu Co.</p>
        <p style={{ marginBottom: "1rem" }}>By using our platform, you agree to abide by our artist conduct rules, escrow payout policies, and commission structures as defined in your specific artist agreement.</p>
        <p style={{ marginTop: "2rem" }}>© 2026 KalaSetu Co. All rights reserved.</p>
      </div>
      <div style={{ marginTop: '3rem' }}><Link href="/" style={{ color: 'var(--primary)' }}>&larr; Back to Home</Link></div>
    </main>
  );
}

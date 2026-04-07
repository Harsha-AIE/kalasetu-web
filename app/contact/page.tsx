import Link from "next/link";
export default function Contact() {
  return (
    <main style={{ padding: "8rem 2rem", maxWidth: 800, margin: "0 auto" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "2rem" }}>Contact Us</h1>
      <div style={{ padding: "3rem", background: "white", borderRadius: 12, border: "1px solid #EAEAEA" }}>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input type="text" placeholder="Your Name" style={{ padding: '1rem', border: '1px solid #EAEAEA', borderRadius: 8 }} required />
          <input type="email" placeholder="Your Email" style={{ padding: '1rem', border: '1px solid #EAEAEA', borderRadius: 8 }} required />
          <textarea placeholder="How can we help you?" rows={5} style={{ padding: '1rem', border: '1px solid #EAEAEA', borderRadius: 8 }} required></textarea>
          <button className="btn-primary" type="button">Send Message</button>
        </form>
      </div>
      <div style={{ marginTop: '3rem', textAlign: 'center' }}><Link href="/" style={{ color: 'var(--primary)' }}>&larr; Back to Home</Link></div>
    </main>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Lock, Loader2 } from "lucide-react";
import { adminApi } from "../../lib/adminApi";
import "../admin.css";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await adminApi.login(email.trim(), password);
      router.replace("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="admin-login-page">
      <div className="admin-login-brand">
        <Image src="/Kalasetu_NObg.png" alt="KalaSetu" width={170} height={74} style={{ objectFit: "contain" }} />
      </div>

      <form className="auth-card" onSubmit={submit}>
        <h1 className="admin-login-title">KalaSetu Console</h1>
        <p className="admin-login-sub">Sign in with an admin account to manage the marketplace.</p>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@kalasetuco.com"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>

        {error ? <p className="admin-login-error">{error}</p> : null}

        <button type="submit" className="btn-primary" disabled={busy || !email || !password} style={{ width: "100%", justifyContent: "center", padding: "0.75rem" }}>
          {busy ? <Loader2 size={16} className="spin" /> : <Lock size={16} />}
          {busy ? "Signing in…" : "Enter console"}
        </button>

        <p className="admin-login-hint">
          Demo admins: <code>anita@kalasetuco.com</code> · <code>farhan@kalasetuco.com</code> ·{" "}
          <code>kiran@kalasetuco.com</code> (password <code>123456</code>)
        </p>
      </form>
    </main>
  );
}

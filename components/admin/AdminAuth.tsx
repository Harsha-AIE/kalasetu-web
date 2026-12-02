"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  adminApi,
  clearSession,
  loadStoredSession,
  type AdminMe,
  type Permission,
} from "../../lib/adminApi";

interface AdminAuthState {
  admin: AdminMe | null;
  permissions: Permission[];
  ready: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  can: (perm: Permission) => boolean;
}

const AdminAuthContext = createContext<AdminAuthState | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminMe | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const bootstrap = async () => {
      if (!loadStoredSession()) {
        if (!cancelled) setReady(true);
        return;
      }
      try {
        const me = await adminApi.me();
        if (!cancelled) setAdmin(me);
      } catch {
        clearSession();
      } finally {
        if (!cancelled) setReady(true);
      }
    };
    bootstrap();
    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setError(null);
    const r = await adminApi.login(email, password);
    setAdmin(r.admin);
  }, []);

  const logout = useCallback(async () => {
    await adminApi.logout();
    setAdmin(null);
  }, []);

  const can = useCallback(
    (perm: Permission) => (admin ? admin.permissions.includes(perm) : false),
    [admin]
  );

  const value = useMemo<AdminAuthState>(
    () => ({
      admin,
      permissions: admin?.permissions ?? [],
      ready,
      error,
      login,
      logout,
      can,
    }),
    [admin, ready, error, login, logout, can]
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdmin(): AdminAuthState {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminAuthProvider");
  return ctx;
}

// Minimal admin API client for the web admin (client-side).
// Points at the KalaSetu backend; override with NEXT_PUBLIC_API_URL (without /api/v1).

const BASE = `${(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/+$/, '')}/api/v1`;

let token: string | null = null;
export const setAdminToken = (t: string | null) => {
  token = t;
};

export type CheckStatus = 'pending' | 'uploaded' | 'submitted' | 'verified' | 'rejected';

export interface AdminLoginResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  admin: { id: string; name: string; email: string; role: string; permissions: string[] };
}

export interface VerificationQueueItem {
  artistId: string;
  name: string;
  initials: string;
  avatarUrl?: string | null;
  artForm?: string | null;
  place?: string | null;
  checksDone: number;
  waitingDays: number;
  status: string;
}

export interface DocumentRef {
  url: string;
  name?: string | null;
  uploadedAt?: string | null;
}

export interface VerificationCheck {
  key: string;
  label: string;
  status: CheckStatus;
  documents: DocumentRef[];
  details: Record<string, unknown>;
  note?: string | null;
  uploadedAt?: string | null;
  submittedAt?: string | null;
  verifiedAt?: string | null;
}

export interface Verification {
  status: string;
  checksDone: number;
  checksTotal: number;
  uploadedChecks: number;
  submittedChecks: number;
  checks: VerificationCheck[];
  verifiedAt?: string | null;
  infoRequest?: string | null;
  rejectReason?: string | null;
  underReview: boolean;
}

export interface ArtistPassport {
  id?: string;
  name: string;
  slug?: string | null;
  artForm?: string | null;
  artFormStyle?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
  place?: string | null;
  district?: string | null;
  state?: string | null;
  verified?: boolean;
}

export interface VerificationDesk {
  artist: ArtistPassport;
  phoneMasked: string;
  drafts: number;
  liveWorks: number;
  verification: Verification;
  checks: VerificationCheck[];
  canApprove: boolean;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers || {}),
    },
  });
  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const j = await res.json();
      msg = j?.error?.message || j?.detail || msg;
    } catch {
      /* ignore */
    }
    throw new Error(msg);
  }
  if (res.status === 204) return {} as T;
  return (await res.json()) as T;
}

export const adminApi = {
  async login(email: string, password: string): Promise<AdminLoginResponse> {
    const r = await request<AdminLoginResponse>('/admin/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setAdminToken(r.accessToken);
    return r;
  },
  logout: () => setAdminToken(null),
  queue: () => request<VerificationQueueItem[]>('/admin/verification/queue'),
  desk: (artistId: string) => request<VerificationDesk>(`/admin/verification/${artistId}`),
  decide: (artistId: string, check: string, status: CheckStatus, note?: string | null) =>
    request<VerificationDesk>(`/admin/verification/${artistId}/checks/${check}`, {
      method: 'PUT',
      body: JSON.stringify({ status, note: note ?? null }),
    }),
  approve: (artistId: string) => request<VerificationDesk>(`/admin/verification/${artistId}/approve`, { method: 'POST' }),
  reject: (artistId: string, reason: string) =>
    request<VerificationDesk>(`/admin/verification/${artistId}/reject`, { method: 'POST', body: JSON.stringify({ reason }) }),
  requestInfo: (artistId: string, message: string, check?: string | null) =>
    request<VerificationDesk>(`/admin/verification/${artistId}/request-info`, {
      method: 'POST',
      body: JSON.stringify({ message, check: check ?? undefined }),
    }),
  lock: (artistId: string) => request<VerificationDesk>(`/admin/verification/${artistId}/lock`, { method: 'POST' }),
  unlock: (artistId: string) => request<VerificationDesk>(`/admin/verification/${artistId}/unlock`, { method: 'POST' }),
};

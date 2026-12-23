// Admin API client for the web admin (client-side). Mirrors the FastAPI backend
// (backend/app/api/v1/admin/*) and docs/API_CONTRACT.md. Money is integer rupees,
// dates are ISO 8601 UTC strings. Point it at the backend with NEXT_PUBLIC_API_URL.

const API_ORIGIN = "https://kalasetu-mobile-backend-uvcx.vercel.app";
// Normalize whitespace as well as trailing slashes. Vercel environment values
// copied from terminals can accidentally contain a trailing newline.
const CONFIGURED_API_ORIGIN = (process.env.NEXT_PUBLIC_API_URL || API_ORIGIN)
  .trim()
  .replace(/\/+$/, "");
const BASE = `${CONFIGURED_API_ORIGIN}/api/v1`;

// Origin of the API (without /api/v1), used to resolve backend-relative media URLs.
const ORIGIN = CONFIGURED_API_ORIGIN;

/**
 * Resolve a backend media URL against the configured API origin so it works on
 * any host/IP. Absolute (http/https) and protocol-relative URLs pass through;
 * root-relative paths (e.g. /uploads/seed/...) are prefixed with ORIGIN.
 */
export function resolveMediaUrl(url: string | null | undefined): string {
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  if (url.startsWith('//')) return url;
  if (url.startsWith('/')) return `${ORIGIN}${url}`;
  return url;
}

// ---------------------------------------------------------------------------
// Session handling
// ---------------------------------------------------------------------------

const TOKEN_KEY = 'kalasetu.admin.session';

let accessToken: string | null = null;
let refreshToken: string | null = null;

export class ApiError extends Error {
  code?: string;
  status?: number;
  constructor(message: string, status?: number, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

export function loadStoredSession(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.localStorage.getItem(TOKEN_KEY);
    if (!raw) return false;
    const s = JSON.parse(raw) as { accessToken?: string; refreshToken?: string };
    if (s?.accessToken) {
      accessToken = s.accessToken;
      refreshToken = s.refreshToken ?? null;
      return true;
    }
  } catch {
    /* ignore corrupt storage */
  }
  return false;
}

function persistSession() {
  if (typeof window === 'undefined') return;
  if (accessToken) {
    window.localStorage.setItem(TOKEN_KEY, JSON.stringify({ accessToken, refreshToken }));
  } else {
    window.localStorage.removeItem(TOKEN_KEY);
  }
}

export function clearSession() {
  accessToken = null;
  refreshToken = null;
  if (typeof window !== 'undefined') window.localStorage.removeItem(TOKEN_KEY);
}

function setSession(access: string, refresh?: string | null) {
  accessToken = access;
  refreshToken = refresh ?? refreshToken;
  persistSession();
}

// Backward-compatible token setter used by the login flow.
export const setAdminToken = (t: string | null) => {
  if (t) {
    setSession(t);
  } else {
    clearSession();
  }
};

// ---------------------------------------------------------------------------
// Transport
// ---------------------------------------------------------------------------

async function parseError(res: Response): Promise<ApiError> {
  let message = `Request failed (${res.status})`;
  let code: string | undefined;
  try {
    const j = await res.json();
    message = j?.error?.message || j?.detail || message;
    code = j?.error?.code;
  } catch {
    /* ignore */
  }
  return new ApiError(message, res.status, code);
}

async function doFetch(path: string, init?: RequestInit): Promise<Response> {
  return fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      Accept: 'application/json',
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...(init?.headers || {}),
    },
  });
}

async function request<T>(path: string, init?: RequestInit, retried = false): Promise<T> {
  const res = await doFetch(path, init);

  // Transparent token refresh on expiry.
  if (res.status === 401 && !retried && refreshToken) {
    let refreshed = false;
    try {
      const r = await fetch(`${BASE}/admin/auth/refresh`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });
      if (r.ok) {
        const j = (await r.json()) as TokenPair;
        setSession(j.accessToken, j.refreshToken);
        refreshed = true;
      } else {
        clearSession();
      }
    } catch {
      /* network error: leave tokens, let the caller surface the 401 */
    }
    if (refreshed) return request<T>(path, init, true);
  }

  if (!res.ok) throw await parseError(res);
  if (res.status === 204) return {} as T;
  return (await res.json()) as T;
}

function qs(params: Record<string, unknown>): string {
  const usp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null || v === '') continue;
    if (Array.isArray(v)) v.forEach((x) => usp.append(k, String(x)));
    else usp.append(k, String(v));
  }
  const s = usp.toString();
  return s ? `?${s}` : '';
}

// ---------------------------------------------------------------------------
// Common types (mirror backend schemas / shared/src/types/api.ts)
// ---------------------------------------------------------------------------

export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface OkResponse {
  ok: boolean;
}

export type Rupees = number;
export type ISODate = string;

export type Permission =
  | 'dashboard.view'
  | 'analytics.view'
  | 'waitlist.view'
  | 'waitlist.manage'
  | 'waitlist.export'
  | 'contacts.reveal'
  | 'artists.view'
  | 'artists.verify'
  | 'artists.manage'
  | 'artworks.view'
  | 'artworks.review'
  | 'artworks.edit'
  | 'artworks.feature'
  | 'orders.view'
  | 'orders.manage'
  | 'escrow.view'
  | 'escrow.freeze'
  | 'payouts.approve'
  | 'claims.decide'
  | 'support.manage'
  | 'buyers.view'
  | 'reviews.moderate'
  | 'categories.manage'
  | 'content.manage'
  | 'settings.view'
  | 'settings.manage'
  | 'admins.manage'
  | 'audit.view';

export type AdminRole = 'super' | 'support' | 'sales' | 'marketing' | 'operations';
export type AdminStatus = 'active' | 'disabled';

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  tokenType: 'bearer';
  expiresIn: number;
}

export interface Admin {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: AdminStatus;
  lastLoginAt?: ISODate | null;
  createdAt?: ISODate | null;
}

export interface AdminMe extends Admin {
  permissions: Permission[];
}

export interface AdminLoginResponse extends TokenPair {
  admin: AdminMe;
}

// ---- Dashboard ----

export interface Kpi {
  key: string;
  label: string;
  value: number;
  display: string;
  hint?: string | null;
}

export interface AttentionItem {
  kind: 'claim' | 'payouts' | 'verification' | 'pickup' | 'artwork_review' | 'ticket';
  severity: 'urgent' | 'normal';
  title: string;
  detail: string;
  actionLabel: string;
  link: string;
}

export interface SeriesPoint {
  label: string;
  value: number;
  secondary?: number | null;
}

export type OrderStatus =
  | 'placed'
  | 'pickup_scheduled'
  | 'ready_for_pickup'
  | 'in_transit'
  | 'out_for_delivery'
  | 'delivered'
  | 'completed'
  | 'damage_claim'
  | 'cancelled';

export interface AdminDashboard {
  kpis: Kpi[];
  attention: AttentionItem[];
  pipeline: Partial<Record<OrderStatus, number>>;
  waitlistWeekly: SeriesPoint[];
  salesDaily: SeriesPoint[];
  waitlistSources: SeriesPoint[];
  navCounts: Record<string, number>;
}

export interface SalesReport {
  fromDate: ISODate;
  toDate: ISODate;
  orders: number;
  gross: Rupees;
  commission: Rupees;
  gstCollected: Rupees;
  shippingCollected: Rupees;
  averageOrder: Rupees;
  daily: SeriesPoint[];
  byArtForm: SeriesPoint[];
}

// ---- Settings ----

export interface PlatformSettings {
  commissionPercent: number;
  gstPercent: number;
  commissionGstPercent: number;
  payoutHoldDays: number;
  damageWindowHours: number;
  shippingSmall: Rupees;
  shippingLarge: Rupees;
  smallMaxInches: number;
  gstin: string;
  legalName: string;
  registeredAddress: string;
  supportEmail: string;
  supportPhone?: string | null;
  minPayoutAmount: Rupees;
  updatedAt?: ISODate | null;
  updatedBy?: string | null;
}

export type PlatformSettingsUpdate = Partial<Omit<PlatformSettings, 'updatedAt' | 'updatedBy'>>;

// ---- Escrow / ledger / payouts ----

export type LedgerState = 'on_hold' | 'available' | 'requested' | 'paid' | 'frozen' | 'cancelled';
export type MoneyChip = 'held' | 'released' | 'requested' | 'paid' | 'frozen' | 'refunded' | 'cancelled';
export type PayoutStatus = 'requested' | 'paid' | 'rejected';

export interface EscrowBucket {
  amount: Rupees;
  count: number;
}

export interface EscrowSummary {
  heldInEscrow: Rupees;
  heldBeforeDelivery: EscrowBucket;
  onHold: EscrowBucket;
  frozen: EscrowBucket;
  available: EscrowBucket;
  requested: EscrowBucket;
  paidThisMonth: EscrowBucket;
  asOf: ISODate;
}

export interface LedgerEvent {
  state: LedgerState;
  at: ISODate;
  by?: string | null;
  note?: string | null;
}

export interface LedgerEntry {
  id: string;
  artistId: string;
  artistName?: string | null;
  orderId: string;
  orderCode: string;
  artworkTitle: string;
  gross: Rupees;
  shippingFee: Rupees;
  commissionPercent: number;
  commission: Rupees;
  amount: Rupees;
  state: LedgerState;
  moneyChip: MoneyChip;
  deliveredAt?: ISODate | null;
  holdUntil?: ISODate | null;
  availableAt?: ISODate | null;
  payoutId?: string | null;
  paidAt?: ISODate | null;
  utr?: string | null;
  frozenByClaimId?: string | null;
  history: LedgerEvent[];
  createdAt: ISODate;
}

export interface PayoutMethod {
  id: string;
  type: 'bank' | 'upi';
  label: string;
  bankName?: string | null;
  accountLast4?: string | null;
  upiId?: string | null;
  verified: boolean;
  isDefault: boolean;
}

export interface Payout {
  id: string;
  artistId: string;
  artistName?: string | null;
  amount: Rupees;
  entryIds: string[];
  orderCodes: string[];
  method: PayoutMethod;
  status: PayoutStatus;
  utr?: string | null;
  requestedAt: ISODate;
  decidedAt?: ISODate | null;
  decidedBy?: string | null;
  rejectReason?: string | null;
}

// ---- Orders ----

export type PaymentMethod = 'upi' | 'card' | 'netbanking';
export type PaymentStatus = 'created' | 'paid' | 'failed' | 'cancelled' | 'refunded' | 'partially_refunded';
export type ShippingMode = 'included' | 'at_checkout';
export type SizeClass = 'small' | 'large';

export interface ShippingAddress {
  fullName: string;
  phone: string;
  line1: string;
  line2?: string | null;
  area?: string | null;
  city: string;
  state: string;
  pincode: string;
}

export interface OrderArtwork {
  id: string;
  code: string;
  slug: string;
  title: string;
  imageUrl?: string | null;
  widthIn?: number | null;
  heightIn?: number | null;
  artForm?: string | null;
}

export interface PriceBreakdown {
  price: Rupees;
  gstPercent: number;
  gst: Rupees;
  buyerPrice: Rupees;
  shippingMode: ShippingMode;
  sizeClass: SizeClass;
  shippingFee: Rupees;
  total: Rupees;
  commissionPercent: number;
  commission: Rupees;
  artistNet: Rupees;
}

export interface OrderPayment {
  paymentId: string;
  method?: PaymentMethod | null;
  provider: 'razorpay' | 'mock';
  providerPaymentId?: string | null;
  status: PaymentStatus;
  paidAt?: ISODate | null;
}

export interface PickupInfo {
  windowStart?: ISODate | null;
  windowEnd?: ISODate | null;
  code?: string | null;
  partner?: string | null;
  trackingId?: string | null;
  collectedAt?: ISODate | null;
}

export interface PackingChecklist {
  dry: boolean;
  signedAndStickered: boolean;
  wrappedFlat: boolean;
  photosTaken: boolean;
  photoUrls: string[];
  completedAt?: ISODate | null;
}

export interface TimelineEvent {
  status: OrderStatus;
  at: ISODate;
  note?: string | null;
  by?: string | null;
}

export interface OrderStep {
  status: OrderStatus;
  label: string;
  at?: ISODate | null;
  note?: string | null;
  done: boolean;
  current: boolean;
  moneyChip?: MoneyChip | null;
}

export interface TicketRef {
  id: string;
  code: string;
  subject: string;
  status: string;
}

export interface ClaimRef {
  id: string;
  status: string;
  ticketCode?: string | null;
  openedAt?: ISODate | null;
}

export interface Order {
  id: string;
  code: string;
  status: OrderStatus;
  artwork: OrderArtwork;
  artistId: string;
  artistName: string;
  buyerId: string;
  buyerName: string;
  buyerFirstName: string;
  buyerCity: string;
  buyerPhone?: string | null;
  shippingAddress: ShippingAddress;
  pricing: PriceBreakdown;
  payment?: OrderPayment | null;
  pickup: PickupInfo;
  packing: PackingChecklist;
  timeline: TimelineEvent[];
  steps: OrderStep[];
  moneyChip?: MoneyChip | null;
  ledgerState?: LedgerState | null;
  expectedDeliveryAt?: ISODate | null;
  deliveredAt?: ISODate | null;
  damageWindowEndsAt?: ISODate | null;
  holdUntil?: ISODate | null;
  completedAt?: ISODate | null;
  cancelledAt?: ISODate | null;
  cancelReason?: string | null;
  claim?: ClaimRef | null;
  tickets: TicketRef[];
  certificateId?: string | null;
  invoiceNumber?: string | null;
  createdAt: ISODate;
}

export type ClaimStatus = 'open' | 'approved' | 'rejected';

export interface ClaimRefund {
  amount: Rupees;
  status: 'pending' | 'processed' | 'failed';
  processedAt?: ISODate | null;
}

export interface DamageClaim {
  id: string;
  orderId: string;
  orderCode: string;
  ticketId: string;
  ticketCode: string;
  buyerId: string;
  buyerName: string;
  artistId: string;
  artistName: string;
  artworkTitle: string;
  description: string;
  photoUrls: string[];
  status: ClaimStatus;
  frozenAmount: Rupees;
  openedAt: ISODate;
  hoursAfterDelivery?: number | null;
  decidedAt?: ISODate | null;
  decidedBy?: string | null;
  decisionNote?: string | null;
  refund?: ClaimRefund | null;
}

export interface AuditEntry {
  id: string;
  at: ISODate;
  actorType: 'admin' | 'consumer' | 'artist' | 'system';
  actorId?: string | null;
  actorName: string;
  actorRole?: string | null;
  action: string;
  area: string;
  entityType?: string | null;
  entityId?: string | null;
  summary: string;
  before?: Record<string, unknown> | null;
  after?: Record<string, unknown> | null;
  ip?: string | null;
}

export interface AdminOrderDetail {
  order: Order;
  ledger?: LedgerEntry | null;
  claim?: DamageClaim | null;
  audit: AuditEntry[];
}

// ---- Artworks ----

export type ArtworkStatus = 'draft' | 'pending_review' | 'live' | 'edit_required' | 'rejected' | 'sold';
export type Medium = 'acrylic' | 'oils' | 'watercolour' | 'charcoal' | 'natural_pigments' | 'other';
export type PhotoRole = 'front' | 'detail' | 'signature' | 'making_of';

export interface ArtworkPhoto {
  url: string;
  role: PhotoRole;
  width?: number | null;
  height?: number | null;
  caption?: string | null;
}

export interface MakingOfStep {
  day?: number | null;
  label: string;
  photoUrl: string;
  caption?: string | null;
}

export interface PriceSanity {
  flag: 'sane' | 'check_price';
  message: string;
}

export interface Artwork {
  id: string;
  code: string;
  slug: string;
  title: string;
  description?: string | null;
  tagline?: string | null;
  artistId: string;
  artistName: string;
  artFormId?: string | null;
  artForm?: string | null;
  artFormStyle?: string | null;
  styleCategoryId?: string | null;
  styleCategory?: string | null;
  medium?: Medium | null;
  materials?: string | null;
  widthIn?: number | null;
  heightIn?: number | null;
  sizeClass?: SizeClass | null;
  price?: Rupees | null;
  previousPrice?: Rupees | null;
  priceDroppedAt?: ISODate | null;
  shippingMode: ShippingMode;
  pricing?: PriceBreakdown | null;
  photos: ArtworkPhoto[];
  makingOf: MakingOfStep[];
  quote?: string | null;
  status: ArtworkStatus;
  reviewNote?: string | null;
  featured: boolean;
  featuredScore: number;
  sponsored: boolean;
  sponsoredUntil?: ISODate | null;
  certificateId?: string | null;
  views: number;
  saves: number;
  completeness: number;
  missing: string[];
  priceSanity?: PriceSanity | null;
  createdAt?: ISODate | null;
  updatedAt?: ISODate | null;
  submittedAt?: ISODate | null;
  publishedAt?: ISODate | null;
  soldAt?: ISODate | null;
}

// ---- Support ----

export type TicketCategory =
  | 'damage'
  | 'pickup_delay'
  | 'payout'
  | 'address_change'
  | 'certificate'
  | 'order'
  | 'find_request'
  | 'artist_question'
  | 'other';
export type TicketPriority = 'low' | 'normal' | 'urgent';
export type TicketStatus = 'open' | 'replied' | 'resolved' | 'closed';
export type RequesterType = 'consumer' | 'artist' | 'guest';

export interface TicketMessage {
  id: string;
  authorType: 'requester' | 'support' | 'system';
  authorName: string;
  body: string;
  attachments: string[];
  internal: boolean;
  at: ISODate;
}

export interface SupportTicket {
  id: string;
  code: string;
  requesterType: RequesterType;
  requesterId?: string | null;
  requesterName: string;
  requesterCity?: string | null;
  contactEmail?: string | null;
  category: TicketCategory;
  subject: string;
  orderId?: string | null;
  orderCode?: string | null;
  priority: TicketPriority;
  status: TicketStatus;
  assignedToId?: string | null;
  assignedToName?: string | null;
  claimId?: string | null;
  messages: TicketMessage[];
  lastMessageAt?: ISODate | null;
  createdAt: ISODate;
  updatedAt?: ISODate | null;
}

export interface TicketList {
  items: SupportTicket[];
  total: number;
  counts: { open: number; urgent: number; damage: number; pickup_delay: number; payout: number };
}

// ---- Content ----

export type CategoryKind = 'art_form' | 'style';
export type SuggestionStatus = 'pending' | 'approved' | 'rejected';
export type BannerPlacement = 'website_hero' | 'app_home' | 'today_story';
export type BannerStatus = 'draft' | 'live' | 'ended';
export type FaqAudience = 'buyer' | 'artist' | 'all';
export type ReviewStatus = 'visible' | 'hidden';

export interface Category {
  id: string;
  kind: CategoryKind;
  name: string;
  slug: string;
  region?: string | null;
  description?: string | null;
  imageUrl?: string | null;
  order: number;
  visible: boolean;
  workCount: number;
}

export interface CategorySuggestion {
  id: string;
  kind: CategoryKind;
  name: string;
  note?: string | null;
  artistId: string;
  artistName?: string | null;
  status: SuggestionStatus;
  decisionNote?: string | null;
  decidedBy?: string | null;
  decidedAt?: ISODate | null;
  createdAt?: ISODate | null;
}

export interface Banner {
  id: string;
  placement: BannerPlacement;
  title: string;
  headline: string;
  subtitle?: string | null;
  buttonText?: string | null;
  buttonUrl?: string | null;
  imageUrl?: string | null;
  artistId?: string | null;
  status: BannerStatus;
  startsAt?: ISODate | null;
  endsAt?: ISODate | null;
  publishedBy?: string | null;
  publishedAt?: ISODate | null;
  updatedAt?: ISODate | null;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: string;
  audience: FaqAudience;
  order: number;
  visible: boolean;
}

export interface Review {
  id: string;
  orderId?: string | null;
  artworkId: string;
  artworkTitle: string;
  artworkImageUrl?: string | null;
  artistId: string;
  artistName: string;
  buyerFirstName: string;
  buyerCity: string;
  rating: number;
  comment?: string | null;
  homePhotoUrl?: string | null;
  thankYouNote?: string | null;
  artistThanks?: string | null;
  verifiedPurchase: boolean;
  status: ReviewStatus;
  createdAt: ISODate;
}

// ---- Artists / buyers ----

export interface AdminArtistRow {
  id: string;
  name: string;
  slug?: string | null;
  artForm?: string | null;
  place?: string | null;
  phoneMasked: string;
  verificationStatus: string;
  checksDone: number;
  stats: Record<string, number>;
  featured: boolean;
  sponsored: boolean;
  status: string;
  createdAt?: ISODate | null;
}

export interface AdminBuyerRow {
  id: string;
  name: string;
  city?: string | null;
  emailMasked?: string | null;
  phoneMasked: string;
  orders: number;
  spend: Rupees;
  isKalaPatron: boolean;
  hasOpenClaim: boolean;
  status: string;
}

export interface AdminBuyerDetail extends AdminBuyerRow {
  defaultAddress?: string | null;
  recentOrders: Record<string, unknown>[];
  openTickets: Record<string, unknown>[];
  certificates: string[];
}

export interface RevealedContact {
  email?: string | null;
  phone?: string | null;
  address?: string | null;
}

export interface RolesMatrix {
  roles: { role: AdminRole; permissions: Permission[] }[];
  allPermissions: Permission[];
}

// ---- Verification (artist approvals) ----

export type CheckStatus = 'pending' | 'uploaded' | 'submitted' | 'verified' | 'rejected';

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
  slug?: string | null;
  name: string;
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

// ---------------------------------------------------------------------------
// Endpoint surface
// ---------------------------------------------------------------------------

export const adminApi = {
  // ---- auth ----
  async login(email: string, password: string): Promise<AdminLoginResponse> {
    const r = await request<AdminLoginResponse>('/admin/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setSession(r.accessToken, r.refreshToken);
    return r;
  },
  me: () => request<AdminMe>('/admin/me'),
  async logout() {
    const rt = refreshToken;
    clearSession();
    if (rt) {
      try {
        await fetch(`${BASE}/admin/auth/logout`, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken: rt }),
        });
      } catch {
        /* ignore network errors on logout */
      }
    }
  },

  // ---- dashboard / reports ----
  dashboard: () => request<AdminDashboard>('/admin/dashboard'),
  salesReport: (from?: string, to?: string) => request<SalesReport>(`/admin/reports/sales${qs({ from, to })}`),
  gstReport: (month: string) => request<Record<string, unknown>[]>(`/admin/reports/gst${qs({ month })}`),

  // ---- settings ----
  settings: () => request<PlatformSettings>('/admin/settings'),
  updateSettings: (patch: PlatformSettingsUpdate) =>
    request<PlatformSettings>('/admin/settings', { method: 'PUT', body: JSON.stringify(patch) }),

  // ---- verification ----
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

  // ---- artists ----
  artists: (params: Record<string, unknown> = {}) => request<Page<AdminArtistRow>>(`/admin/artists${qs(params)}`),
  artist: (id: string) => request<VerificationDesk>(`/admin/artists/${id}`),
  updateArtist: (id: string, patch: Record<string, unknown>) =>
    request<AdminArtistRow>(`/admin/artists/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),
  revealArtist: (id: string, reason: string) =>
    request<RevealedContact>(`/admin/artists/${id}/reveal`, { method: 'POST', body: JSON.stringify({ reason }) }),

  // ---- artworks ----
  artworks: (params: Record<string, unknown> = {}) => request<Page<Artwork>>(`/admin/artworks${qs(params)}`),
  artwork: (id: string) => request<Artwork>(`/admin/artworks/${id}`),
  updateArtwork: (id: string, patch: Record<string, unknown>) =>
    request<Artwork>(`/admin/artworks/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),
  approveArtwork: (id: string) => request<Artwork>(`/admin/artworks/${id}/approve`, { method: 'POST' }),
  requestEditArtwork: (id: string, note: string) =>
    request<Artwork>(`/admin/artworks/${id}/request-edit`, { method: 'POST', body: JSON.stringify({ note }) }),
  rejectArtwork: (id: string, note: string) =>
    request<Artwork>(`/admin/artworks/${id}/reject`, { method: 'POST', body: JSON.stringify({ note }) }),
  unpublishArtwork: (id: string, note: string) =>
    request<Artwork>(`/admin/artworks/${id}/unpublish`, { method: 'POST', body: JSON.stringify({ note }) }),
  setArtworkFlags: (id: string, flags: Record<string, unknown>) =>
    request<Artwork>(`/admin/artworks/${id}/flags`, { method: 'PATCH', body: JSON.stringify(flags) }),

  // ---- orders ----
  orders: (params: Record<string, unknown> = {}) => request<Page<Order>>(`/admin/orders${qs(params)}`),
  order: (idOrCode: string) => request<AdminOrderDetail>(`/admin/orders/${idOrCode}`),
  updateOrderStatus: (idOrCode: string, patch: Record<string, unknown>) =>
    request<Order>(`/admin/orders/${idOrCode}/status`, { method: 'POST', body: JSON.stringify(patch) }),
  cancelOrder: (idOrCode: string, patch: Record<string, unknown>) =>
    request<Order>(`/admin/orders/${idOrCode}/cancel`, { method: 'POST', body: JSON.stringify(patch) }),
  claims: (status?: string) => request<DamageClaim[]>(`/admin/claims${qs({ status })}`),
  decideClaim: (id: string, decision: 'approve' | 'reject', note: string) =>
    request<DamageClaim>(`/admin/claims/${id}/decide`, { method: 'POST', body: JSON.stringify({ decision, note }) }),

  // ---- escrow ----
  escrowSummary: () => request<EscrowSummary>('/admin/escrow/summary'),
  escrowEntries: (params: Record<string, unknown> = {}) => request<Page<LedgerEntry>>(`/admin/escrow/entries${qs(params)}`),
  freezeEntry: (id: string, reason: string) =>
    request<LedgerEntry>(`/admin/escrow/entries/${id}/freeze`, { method: 'POST', body: JSON.stringify({ reason }) }),
  releaseEntry: (id: string, reason: string) =>
    request<LedgerEntry>(`/admin/escrow/entries/${id}/release`, { method: 'POST', body: JSON.stringify({ reason }) }),
  payouts: (status = 'requested') => request<Payout[]>(`/admin/payouts${qs({ status })}`),
  approvePayout: (id: string, utr: string) =>
    request<Payout>(`/admin/payouts/${id}/approve`, { method: 'POST', body: JSON.stringify({ utr }) }),
  rejectPayout: (id: string, reason: string) =>
    request<Payout>(`/admin/payouts/${id}/reject`, { method: 'POST', body: JSON.stringify({ reason }) }),

  // ---- support ----
  tickets: (params: Record<string, unknown> = {}) => request<TicketList>(`/admin/support/tickets${qs(params)}`),
  ticket: (idOrCode: string) => request<SupportTicket>(`/admin/support/tickets/${idOrCode}`),
  replyTicket: (idOrCode: string, body: string, internal = false, attachments?: string[]) =>
    request<SupportTicket>(`/admin/support/tickets/${idOrCode}/messages`, {
      method: 'POST',
      body: JSON.stringify({ body, internal, attachments: attachments ?? [] }),
    }),
  updateTicket: (idOrCode: string, patch: Record<string, unknown>) =>
    request<SupportTicket>(`/admin/support/tickets/${idOrCode}`, { method: 'PATCH', body: JSON.stringify(patch) }),
  assignableAdmins: () => request<Admin[]>('/admin/admins/assignable'),

  // ---- buyers ----
  buyers: (params: Record<string, unknown> = {}) => request<Page<AdminBuyerRow>>(`/admin/buyers${qs(params)}`),
  buyer: (id: string) => request<AdminBuyerDetail>(`/admin/buyers/${id}`),
  revealBuyer: (id: string, reason: string) =>
    request<RevealedContact>(`/admin/buyers/${id}/reveal`, { method: 'POST', body: JSON.stringify({ reason }) }),

  // ---- content ----
  categories: (kind?: CategoryKind) => request<Category[]>(`/admin/categories${qs({ kind })}`),
  createCategory: (input: Record<string, unknown>) =>
    request<Category>('/admin/categories', { method: 'POST', body: JSON.stringify(input) }),
  updateCategory: (id: string, patch: Record<string, unknown>) =>
    request<Category>(`/admin/categories/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),
  deleteCategory: (id: string) => request<void>(`/admin/categories/${id}`, { method: 'DELETE' }),
  categorySuggestions: (status = 'pending') => request<CategorySuggestion[]>(`/admin/category-suggestions${qs({ status })}`),
  approveSuggestion: (id: string) => request<CategorySuggestion>(`/admin/category-suggestions/${id}/approve`, { method: 'POST' }),
  rejectSuggestion: (id: string, note: string) =>
    request<CategorySuggestion>(`/admin/category-suggestions/${id}/reject`, { method: 'POST', body: JSON.stringify({ note }) }),
  banners: (placement?: BannerPlacement) => request<Banner[]>(`/admin/banners${qs({ placement })}`),
  createBanner: (input: Record<string, unknown>) =>
    request<Banner>('/admin/banners', { method: 'POST', body: JSON.stringify(input) }),
  updateBanner: (id: string, patch: Record<string, unknown>) =>
    request<Banner>(`/admin/banners/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),
  publishBanner: (id: string) => request<Banner>(`/admin/banners/${id}/publish`, { method: 'POST' }),
  unpublishBanner: (id: string) => request<Banner>(`/admin/banners/${id}/unpublish`, { method: 'POST' }),
  deleteBanner: (id: string) => request<void>(`/admin/banners/${id}`, { method: 'DELETE' }),
  faqs: () => request<Faq[]>('/admin/faqs'),
  reviews: (status?: string) => request<Review[]>(`/admin/reviews${qs({ status })}`),
  moderateReview: (id: string, status: ReviewStatus) =>
    request<Review>(`/admin/reviews/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),

  // ---- roles / admins / audit ----
  roles: () => request<RolesMatrix>('/admin/roles'),
  admins: () => request<Admin[]>('/admin/admins'),
  createAdmin: (input: Record<string, unknown>) =>
    request<Admin>('/admin/admins', { method: 'POST', body: JSON.stringify(input) }),
  updateAdmin: (id: string, patch: Record<string, unknown>) =>
    request<Admin>(`/admin/admins/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),
  resetAdminPassword: (id: string, newPassword: string) =>
    request<void>(`/admin/admins/${id}/reset-password`, { method: 'POST', body: JSON.stringify({ newPassword }) }),
  audit: (params: Record<string, unknown> = {}) => request<Page<AuditEntry>>(`/admin/audit${qs(params)}`),

  // ---- waitlist ----
  waitlist: (params: Record<string, unknown> = {}) =>
    request<{ items: Record<string, unknown>[]; total: number; page: number; pageSize: number; counts: Record<string, number> }>(
      `/admin/waitlist${qs(params)}`
    ),
};

/**
 * Download an authenticated CSV endpoint (e.g. /admin/audit/export.csv) as a
 * file. Uses the stored bearer token, so it works from the browser.
 */
export async function downloadAdminCsv(path: string, filename: string): Promise<void> {
  const res = await doFetch(path);
  if (!res.ok) throw await parseError(res);
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

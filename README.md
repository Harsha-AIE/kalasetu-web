# KalaSetu — Website (Landing Page + Admin Panel)

The web side of **KalaSetu**, India's marketplace for original artwork by Indian artists (kalasetuco.com).

| Area | Routes | Status |
|---|---|---|
| Landing page | `/` | Static. The waitlist form isn't connected yet (task W2). |
| Public pages | `/artists`, `/artists/[id]`, `/marketplace`, `/marketplace/[id]`, `/about`, `/community`, `/contact`, legal pages | Hardcoded mock data |
| Admin panel | `/login`, `/admin/*` (approvals, pricing, escrow, sales, marketing, commission, support, roles, audit) | UI mock only. The role comes from `?role=` in the URL, and the demo password is `123456` (task W1). |

The **mobile apps and the backend API** live in [TruvalAI/andriods_kalasetu](https://github.com/TruvalAI/andriods_kalasetu).

## 📚 Start here

All onboarding and task docs are in the mobile repo:

- [`docs/INTERN_GUIDE.md`](https://github.com/TruvalAI/andriods_kalasetu/blob/main/docs/INTERN_GUIDE.md): product overview, setup, architecture, rules
- [`docs/TASKS.md`](https://github.com/TruvalAI/andriods_kalasetu/blob/main/docs/TASKS.md): the task list. Website tasks are **W1 (Admin RBAC)** and **W2 (Landing page)** in section 8.
- [`docs/PRODUCT_SPEC.md`](https://github.com/TruvalAI/andriods_kalasetu/blob/main/docs/PRODUCT_SPEC.md): product specification

## ⚡ Getting started

Requires Node 20+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build + type check
npm run lint       # ESLint (next core-web-vitals + typescript)
```

> ⚠️ **This project uses Next.js 16, which has breaking changes from older versions.** Before writing code, check the relevant guide in `node_modules/next/dist/docs/`. For example, in dynamic routes `params` is a Promise and must be awaited.

## 🧱 How it's built

- **Stack:** Next.js 16 App Router, React 19, TypeScript (strict), and `lucide-react` icons. There's no Tailwind or other UI library.
- **Styling:**
  - Global CSS plus inline styles.
  - Design tokens are `:root` variables in `app/globals.css`, such as `--primary`, `--text-main` and `--text-muted`.
  - `app/admin.css` and `app/responsive.css` load only inside `/admin`.
- **Fonts:** Inter (body) and Playfair Display (headings), loaded via `next/font` in `app/layout.tsx`.
- **Layout:** public pages include `<Navbar />` and `<Footer />` from `components/` themselves; the root layout doesn't include them.
- **Admin sidebar:** `app/admin/layout.tsx` filters the nav items by role. Task W1 replaces the URL-based role with real login and server permissions.

## 🎨 Brand (website)

| Role | Value |
|---|---|
| Primary | Yellow `#FDBF0F` (hover `#e5ac0d`) |
| Text | `#1B1B1B` / muted `#6B7280` |
| Background | `#FAFAFA` · pale yellow sections `#FDFBEE` |

The mobile apps use a different, terracotta palette on purpose. Keep each product in its own palette.

---

*Prepared by Srish AI Coding Agent · For any queries, contact itsme@srish.site*

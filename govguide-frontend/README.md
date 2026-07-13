# Scheme Setu AI — Frontend (Phase 1)

Authentication + Landing Page foundation for the Scheme Setu AI platform, built with
React, TypeScript, Tailwind CSS, React Router, React Hook Form, Framer Motion,
Axios, and Lucide icons.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To type-check and build for production:

```bash
npm run build
npm run preview
```

## What's included

**Pages** (`src/pages`)
- `LandingPage.tsx` — assembles the sections in `src/pages/landing/`: Hero,
  Categories, Stats, Features, How It Works, Testimonials, FAQ, CTA
- `LoginPage.tsx`, `RegisterPage.tsx`, `ForgotPasswordPage.tsx` — full form
  validation via `react-hook-form`, password visibility toggle, remember me
- `DashboardPage.tsx` — UI-only dashboard: welcome card, eligible schemes,
  saved schemes, notifications, quick actions, sidebar navigation
- `AboutPage.tsx`, `ContactPage.tsx`, `NotFoundPage.tsx`

**Reusable components** (`src/components`)
- `layout/`: `Navbar`, `Footer`, `Sidebar`, `Layout`
- `ui/`: `Button`, `Card`, `Input`, `SearchBar`, `Loader`
- Toast notifications are provided globally via `context/ToastContext.tsx`
  (call `useToast().showToast(message, type)` from anywhere)

**State**
- `context/AuthContext.tsx` — mock auth (login/register/logout) with an
  in-memory user. Swap the two `setTimeout` stubs for real API calls (e.g. via
  `axios`) once the backend auth endpoints exist — that's the only place that
  needs to change.
- `context/ToastContext.tsx` — global toast queue.

## Design tokens

Colors, fonts, shadows, and radii are centralized in `tailwind.config.js`:

| Token | Value |
|---|---|
| `primary` | `#2563EB` |
| `secondary` | `#16A34A` |
| `accent` | `#F59E0B` |
| `surface` (background) | `#F8FAFC` |
| `ink` (text) | `#1F2937` |

Fonts: **Plus Jakarta Sans** (display/headings), **Inter** (body),
**IBM Plex Mono** (data labels, stats, eyebrows) — loaded via Google Fonts in
`index.html`.

## Notes for Phase 2+

- Replace `AuthContext`'s mock `login`/`register` with real API calls (an
  `axios` instance is a dependency already; add `src/lib/api.ts` when the
  backend is ready).
- The Dashboard is intentionally UI-only per the Phase 1 brief — wire up real
  eligible-scheme data, saved schemes, and notifications from the matching
  engine API in a later phase.
- Search bars are currently local-only (`onSearch` prop is optional); connect
  them to the real scheme search endpoint when available.

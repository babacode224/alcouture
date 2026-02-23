# AL COUTURE & FASHION ACADEMY — Local Setup Guide

## Tech Stack

- **Frontend:** React 19 + TypeScript + Tailwind CSS 4 + Vite
- **Backend:** Express 4 + tRPC 11
- **Database:** MySQL / TiDB (via Drizzle ORM)
- **Package Manager:** pnpm

## Prerequisites

- Node.js 22+
- pnpm (`npm install -g pnpm`)
- A MySQL/TiDB database (optional — the frontend works without it)

## Quick Start

```bash
# 1. Install dependencies
pnpm install

# 2. Copy environment variables
cp .env.example .env
# Fill in DATABASE_URL and JWT_SECRET in .env

# 3. Start the dev server (frontend + backend together)
pnpm dev
```

The app will be available at **http://localhost:3000**

## Environment Variables (.env)

| Variable | Description |
|---|---|
| `DATABASE_URL` | MySQL connection string e.g. `mysql://user:pass@host:3306/db` |
| `JWT_SECRET` | Any random secret string for session signing |
| `VITE_APP_ID` | Manus OAuth App ID (leave blank for local dev without auth) |
| `OAUTH_SERVER_URL` | Manus OAuth backend URL |
| `VITE_OAUTH_PORTAL_URL` | Manus login portal URL |

> **Note:** For front-end only development (no auth, no database), you can run without any env vars. All pages and UI components work independently.

## Project Structure

```
alcouture_website/
├── client/
│   ├── index.html                ← HTML entry point (fonts loaded here)
│   └── src/
│       ├── App.tsx               ← Routes & layout wrapper
│       ├── index.css             ← Global styles & brand color tokens
│       ├── components/
│       │   ├── Navbar.tsx        ← Sticky nav with mobile menu & cart badge
│       │   ├── Footer.tsx        ← Site footer with links & contact
│       │   └── CartSidebar.tsx   ← Slide-in shopping cart sidebar
│       ├── contexts/
│       │   ├── CartContext.tsx   ← UI-only cart state (add/remove/quantity)
│       │   └── ThemeContext.tsx  ← Light/dark theme provider
│       ├── lib/
│       │   └── data.ts           ← All static data (products, courses, gallery, etc.)
│       └── pages/
│           ├── Home.tsx          ← Landing page (hero, products, stats, testimonials)
│           ├── Shop.tsx          ← Marketplace with filters, sorting, product grid
│           ├── ProductDetail.tsx ← Product page with image gallery & add-to-cart
│           ├── Bespoke.tsx       ← Multi-step bespoke order form
│           ├── Academy.tsx       ← Fashion academy courses & application form
│           ├── Gallery.tsx       ← Portfolio & collection showcases with lightbox
│           └── Appointment.tsx   ← Booking calendar with time slots
├── server/
│   ├── routers.ts                ← tRPC API routes
│   ├── db.ts                     ← Database query helpers
│   ├── storage.ts                ← S3 file storage helpers
│   └── _core/                    ← Framework plumbing (OAuth, tRPC, Vite bridge)
├── drizzle/
│   └── schema.ts                 ← Database schema (users table)
├── shared/                       ← Shared types & constants
├── package.json
├── vite.config.ts
├── tsconfig.json
└── todo.md                       ← Feature checklist
```

## Key Scripts

```bash
pnpm dev          # Start dev server with hot reload
pnpm build        # Production build
pnpm test         # Run vitest unit tests
pnpm check        # TypeScript type check (zero errors)
```

## Brand Colors

| Token | Hex Value | Usage |
|---|---|---|
| Primary (Gold) | `#ecb613` | Buttons, accents, highlights, badges |
| Background Light | `#f8f8f6` | Light mode page background |
| Background Dark | `#221d10` | Dark mode background, newsletter section |
| Foreground | Near-black warm | Body text |

These are defined as OKLCH CSS variables in `client/src/index.css` under `:root` (light) and `.dark` (dark mode).

## Typography

- **Manrope** — body text, UI elements, navigation (loaded from Google Fonts in `client/index.html`)
- **Cormorant Garamond** — editorial headings, italic accents

## Customising Content

All product, course, gallery, and testimonial data lives in `client/src/lib/data.ts`. To update:

1. Replace Unsplash image URLs with your own CDN or local `/public` paths.
2. Update product names, prices, sizes, colors, and descriptions.
3. Update course titles, durations, prices, and curriculum arrays.
4. Update testimonial quotes, names, and avatar images.

## Routing

All routes are defined in `client/src/App.tsx`:

| Path | Page |
|---|---|
| `/` | Home |
| `/shop` | Marketplace |
| `/product/:id` | Product Detail |
| `/bespoke` | Bespoke Orders |
| `/academy` | Fashion Academy |
| `/gallery` | Gallery & Portfolio |
| `/appointment` | Appointment Booking |

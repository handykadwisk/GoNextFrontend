# E-Coffee Web (Frontend)

Next.js 15 + React 19 customer-facing application untuk E-Coffee loyalty system.

## Struktur

```
web/
├── app/
│   ├── layout.tsx          # Root layout dengan metadata
│   ├── page.tsx            # Main dashboard page
│   └── globals.css         # Global styles + CSS custom properties
├── lib/
│   ├── api.ts              # API client helpers
│   ├── dashboard.ts        # Dashboard models dan logika
├── components/             # Reusable React components (future)
├── types/
│   └── global.d.ts         # Type declarations untuk CSS imports
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration (Tailwind v4)
├── eslint.config.mjs       # ESLint v9 flat config
├── tsconfig.json           # TypeScript configuration
├── .env.example            # Environment variables example
└── package.json            # Dependencies dan scripts
```

## Styling

### Pendekatan Hybrid

Frontend menggunakan kombinasi **CSS Custom** dan **Tailwind CSS v4** untuk maksimal fleksibilitas:

1. **CSS Custom** (`app/globals.css`)
   - Design system dengan color palette, spacing, border radius
   - Component classes (`panel`, `hero-card`, `selection-grid`, etc)
   - Responsive design yang mobile-first
   - Detailed guide di [STYLING_GUIDE.md](./STYLING_GUIDE.md)

2. **Tailwind CSS v4**
   - Utility-first classes untuk quick styling
   - Color mapping ke CSS custom variables
   - PostCSS plugin: `@tailwindcss/postcss`
   - Bisa di-combine dengan custom classes

### Contoh Usage

```tsx
// Pure custom classes
<div className="panel">
  <div className="panel-head">
    <h2>Title</h2>
  </div>
</div>

// Mix custom + Tailwind
<div className="panel flex gap-4 justify-between">
  <button className="primary-btn">Action</button>
</div>

// Pure Tailwind
<div className="flex flex-col gap-2 p-4 rounded-lg bg-accent">
  ...
</div>
```

## Setup & Development

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Aplikasi akan jalan di `http://localhost:3000`.

### Build untuk Production

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

## Environment Variables

Copy `.env.example` ke `.env.local` dan sesuaikan:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

Default sudah pointing ke backend di `http://localhost:8080`.

## Dependencies

- **Next.js 15.3.1** - React framework dengan App Router
- **React 19.0.0** - UI library
- **TypeScript 5.8.3** - Type safety
- **Tailwind CSS 4.2.4** - Utility CSS framework
- **ESLint 9.25.0** - Code linting
- **PostCSS 8.5.14** - CSS transformation

## Pages & Routes

### `/` (Home)

Main dashboard page dengan:

- Points balance dan membership tier
- Purchase Studio (outlet + product selection)
- Personal promo recommendations
- Rewards redemption vault
- Challenges (gamification)
- Membership level ladder
- Activity feed

## API Integration

Frontend fetch data dari backend API:

- `GET /health` - Backend health check
- `GET /api/v1/dashboard` - Get dashboard state
- `POST /api/v1/select-outlet` - Select outlet
- `POST /api/v1/select-product` - Select product
- `POST /api/v1/purchase` - Make purchase
- `POST /api/v1/redeem` - Redeem reward
- `POST /api/v1/complete-challenge` - Complete challenge
- `POST /api/v1/promo` - Get promo

Kalau backend unreachable, frontend fallback ke local state mutations.

## TypeScript

- Strict mode enabled
- Path alias (relative imports, no `@/`)
- Global type declarations untuk CSS imports

## Performance

- Static generation dengan Next.js
- Image optimization (future)
- CSS minification via PostCSS
- Tree-shaking untuk unused CSS

## Future Improvements

- [ ] Refactor ke component library
- [ ] Add animations (Framer Motion)
- [ ] Implement light mode
- [ ] Add unit tests (Vitest)
- [ ] Add E2E tests (Playwright)
- [ ] Setup Storybook untuk component showcase
- [ ] Add form validation library

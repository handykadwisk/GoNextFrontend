# Styling Guide

Frontend E-Coffee menggunakan kombinasi **CSS custom** untuk design system yang mobile-responsive dan **Tailwind CSS** untuk utility-first styling yang cepat.

## 1. CSS Custom (Design System)

File utama: `app/globals.css`

### Color Palette

```css
:root {
  --bg: #0c0b09; /* Background utama dark */
  --panel: rgba(20, 18, 15, 0.76); /* Panel dengan transparency */
  --panel-strong: rgba(28, 24, 20, 0.92); /* Panel yang lebih solid */
  --line: rgba(255, 255, 255, 0.08); /* Border dan divider */
  --text: #f7f1e8; /* Text color light */
  --muted: #b4a99a; /* Text muted/secondary */
  --accent: #d49b4a; /* Warna accent utama (orange) */
  --accent-2: #8ad7c4; /* Accent secondary (teal) */
  --accent-3: #f05d5e; /* Accent tertiary (red) */
}
```

### Spacing & Border Radius

```css
--radius-xl: 28px; /* Large radius untuk hero */
--radius-lg: 22px; /* Panel radius */
--radius-md: 16px; /* Medium radius */
```

### Shadows

```css
--shadow: 0 28px 80px rgba(0, 0, 0, 0.45); /* Elevation shadow */
```

### Typography

- **Font utama**: Plus Jakarta Sans (--font-jakarta)
- **Font display**: Space Grotesk (--font-grotesk)
- **Letter spacing**: -0.04em untuk heading (tight)
- **Letter spacing**: 0.18em untuk label (wide)

## 2. Component Classes

Custom component classes yang sudah tersedia:

### Layout

- `.app-shell` - Container utama dengan responsive width
- `.backdrop` - Gradient background effect yang fixed
- `.topbar` - Header dengan title dan status

### Card & Panel

- `.hero-card` - Main card untuk balance dan actions
- `.panel` - Card container untuk section
- `.panel-wide` - Panel yang span full width (2 columns)
- `.panel-head` - Header section dalam panel
- `.panel-chip` - Small badge/tag element

### Grid & List

- `.dashboard-grid` - Main grid layout untuk section
- `.selection-grid` - Grid untuk outlet selection
- `.product-grid` - Grid untuk product listing
- `.membership-grid` - Grid untuk tier ladder
- `.reward-list` - Vertical list untuk rewards
- `.challenge-list` - Vertical list untuk challenges
- `.activity-feed` - Chronological activity log

### Button Variants

- `.primary-btn` - Main action button (accent color)
- `.secondary-btn` - Secondary action button
- `.ghost-btn` - Transparent button
- `.action-btn` - Small action button dalam card
- `.reward-btn` - Button spesifik untuk redeem

### State

- `.active` - Untuk item yang dipilih/active
- `:disabled` - State disabled untuk button

### Text Utilities

- `.eyebrow` - Small uppercase label
- `.card-label` - Label dalam card
- `.lede` - Intro paragraph
- `.subtle` - Smaller secondary text
- `.muted` - Dimmed text color
- `.space-y-4` - Vertical spacing utility

## 3. Mobile Responsive

CSS menggunakan:

- **Fluid typography** dengan `clamp()` untuk responsive font sizes
- **Relative units** (rem, %, vh) untuk layout
- **Media queries** untuk breakpoint adaptif
- **Gap dan margin** yang adjustable

### Breakpoint pattern

```css
@media (max-width: 768px) {
  /* Mobile adjustments */
}

@media (max-width: 640px) {
  /* Small mobile adjustments */
}
```

## 4. Tailwind CSS Setup

File utama: `tailwind.config.js`, `postcss.config.js`

### Versi & Konfigurasi

- **Tailwind CSS v4** dengan `@tailwindcss/postcss` PostCSS plugin
- Mode: JIT (Just-in-Time) untuk full flexibility
- Color palette terintegrasi dengan CSS custom variable
- Custom spacing menggunakan design system yang ada
- Dark mode pre-configured

### How to Use Tailwind

Tailwind bisa dipakai untuk utility class yang quick, misalnya:

```tsx
<div className="flex gap-4 p-6 rounded-lg">
  <button className="px-4 py-2 bg-accent text-white rounded-md">
    Click me
  </button>
</div>
```

Atau kombinasikan dengan custom classes:

```tsx
<div className="panel flex justify-between items-center">
  <h2>Title</h2>
  <button className="primary-btn">Action</button>
</div>
```

### Color Mapping

Tailwind color config memetakan CSS custom properties:

```js
colors: {
  accent: 'var(--accent)',        // #d49b4a (orange)
  'accent-2': 'var(--accent-2)',  // #8ad7c4 (teal)
  'accent-3': 'var(--accent-3)',  // #f05d5e (red)
  muted: 'var(--muted)',          // #b4a99a
  panel: 'var(--panel)',          // rgba(20, 18, 15, 0.76)
}
```

### Custom Spacing & Radius

Custom border radius dan shadow juga available:

```js
borderRadius: {
  'xl-custom': 'var(--radius-xl)',  // 28px
  'lg-custom': 'var(--radius-lg)',  // 22px
  'md-custom': 'var(--radius-md)',  // 16px
}

boxShadow: {
  elevation: 'var(--shadow)',  // 0 28px 80px rgba(0, 0, 0, 0.45)
}
```

### PostCSS Config

File `postcss.config.js` menggunakan `@tailwindcss/postcss`:

```js
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

### Co-existing dengan CSS Custom

- Tailwind classes bisa di-combine dengan custom classes
- Contoh: `<div className="panel flex justify-between">`
- Specificity dijaga dengan Tailwind config yang proper
- No conflicts karena CSS custom diload terlebih dahulu

## 5. Development Workflow

### Menambah component baru

1. Lihat apakah styling bisa dicapai dengan existing classes
2. Kalau butuh custom styling baru, tambah ke globals.css dengan class baru
3. Gunakan Tailwind untuk utility styling yang berulang

### Modifikasi styling

1. Edit `app/globals.css` untuk perubahan design system (color, spacing, radius)
2. Edit component class untuk layout/behavior specific
3. Gunakan inline styles (React `style` prop) untuk dynamic styling

### Testing mobile

1. Jalankan `npm run dev`
2. Buka DevTools > Toggle Device Toolbar
3. Test berbagai ukuran (320px, 768px, 1024px+)

## 6. Catatan Performance

- Semua CSS di-scope dalam `.app-shell` untuk cascade control
- Backdrop menggunakan `pointer-events: none` supaya tidak block interaksi
- CSS Grid dan Flexbox untuk responsive layout tanpa media query berlebihan
- Custom properties untuk theme switching (siap untuk light mode future)

## 7. Future Enhancements

- [ ] Implement light mode (tambah media query `prefers-color-scheme`)
- [ ] Animation library (Framer Motion atau CSS Keyframes)
- [ ] Component library dengan Storybook
- [ ] CSS-in-JS untuk dynamic styling kalau needed

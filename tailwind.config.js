/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Map to CSS custom properties
        bg: 'var(--bg)',
        panel: 'var(--panel)',
        'panel-strong': 'var(--panel-strong)',
        line: 'var(--line)',
        text: 'var(--text)',
        muted: 'var(--muted)',
        accent: 'var(--accent)',
        'accent-2': 'var(--accent-2)',
        'accent-3': 'var(--accent-3)',
      },
      borderRadius: {
        'xl-custom': 'var(--radius-xl)',
        'lg-custom': 'var(--radius-lg)',
        'md-custom': 'var(--radius-md)',
      },
      boxShadow: {
        elevation: 'var(--shadow)',
      },
      fontFamily: {
        jakarta: 'var(--font-jakarta)',
        grotesk: 'var(--font-grotesk)',
      },
    },
  },
  plugins: [],
};

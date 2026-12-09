/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    './scripts/build-site.mjs',
    './site-src/js/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg)',
        'surface-1': 'var(--surface-1)',
        'surface-2': 'var(--surface-2)',
        'surface-3': 'var(--surface-3)',
        line: 'var(--border)',
        'line-strong': 'var(--border-strong)',
        'ring-subtle': 'var(--ring)',
        'ring-strong': 'var(--ring-strong)',
        ink: 'var(--ink)',
        'ink-2': 'var(--ink-2)',
        muted: 'var(--muted)',
        brand: {
          DEFAULT: 'rgb(var(--brand-rgb) / <alpha-value>)',
          hover: 'var(--brand-hover)',
          ink: 'var(--brand-ink)',
          deep: 'var(--brand-deep)',
          wash: 'var(--brand-wash)',
          border: 'var(--brand-border)',
        },
        ok: {
          DEFAULT: 'var(--ok)',
          ink: 'var(--ok-ink)',
          wash: 'var(--ok-wash)',
          border: 'var(--ok-border)',
        },
        warn: {
          DEFAULT: 'var(--warn)',
          ink: 'var(--warn-ink)',
          wash: 'var(--warn-wash)',
          border: 'var(--warn-border)',
        },
        danger: {
          DEFAULT: 'var(--danger)',
          ink: 'var(--danger-ink)',
          wash: 'var(--danger-wash)',
          border: 'var(--danger-border)',
        },
        glass: {
          DEFAULT: 'var(--glass-bg)',
          hover: 'var(--glass-bg-hover)',
          floating: 'var(--glass-bg-floating)',
          solid: 'var(--glass-bg-solid)',
          header: 'var(--glass-header-bg)',
          scrolled: 'var(--glass-header-scrolled)',
          border: 'var(--glass-border)',
          'border-hover': 'var(--glass-border-hover)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      borderRadius: {
        ctrl: 'var(--r-ctrl)',
        card: 'var(--r-card)',
        hero: 'var(--r-hero)',
        pill: 'var(--r-pill)',
      },
      boxShadow: {
        'elev-1': 'var(--elev-1)',
        'elev-2': 'var(--elev-2)',
        glass: 'var(--glass-shadow)',
        'glass-hover': 'var(--glass-shadow-hover)',
        'glass-floating': 'var(--glass-shadow-floating)',
      },
      maxWidth: {
        container: '1200px',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        spring: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.55', transform: 'scale(0.88)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'flow-dash': {
          '0%': { strokeDashoffset: '24' },
          '100%': { strokeDashoffset: '0' },
        },
        'toast-in': {
          '0%': { opacity: '0', transform: 'translateY(12px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fade-in 0.45s ease-out both',
        'float-slow': 'float-slow 5.5s ease-in-out infinite',
        'pulse-dot': 'pulse-dot 2.2s ease-in-out infinite',
        marquee: 'marquee 38s linear infinite',
        shimmer: 'shimmer 1.6s linear infinite',
        'flow-dash': 'flow-dash 1.2s linear infinite',
        'toast-in': 'toast-in 0.28s cubic-bezier(0.16, 1, 0.3, 1) both',
        'spin-slow': 'spin-slow 1s linear infinite',
      },
    },
  },
  plugins: [],
};

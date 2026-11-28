/** @type {import('tailwindcss').Config} */

// Colours are CSS variables (space-separated RGB, see src/index.css) so the
// same utility classes work in both light and dark mode.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand colours taken from the KHI Tameraat logo
        brand: {
          lime: '#9DD221', // highlight / primary buttons (use with night text)
          green: v('brand-green'), // accessible accent text (lighter in dark mode)
          forest: '#3E8846', // logo dark green
        },
        ink: {
          DEFAULT: v('ink'), // headings / strong text
          soft: v('ink-soft'), // body text
          muted: v('ink-muted'), // secondary text
        },
        surface: v('surface'), // page + card background
        paper: v('paper'), // alternate section background
        line: v('line'), // hairline borders
        night: '#0C100E', // always-dark sections (hero, footer, CTA)
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1240px',
      },
      height: {
        nav: '60px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'word-in': {
          '0%': { opacity: '0', transform: 'translateY(60%)', filter: 'blur(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)', filter: 'blur(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        'word-in': 'word-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        marquee: 'marquee 40s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

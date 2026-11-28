/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand colours taken from the KHI Tameraat logo
        brand: {
          lime: '#9DD221', // highlight / primary buttons (use with ink text)
          green: '#2F7A3A', // accessible green for text on white
          forest: '#3E8846', // logo dark green
        },
        ink: {
          DEFAULT: '#111614', // headings, dark sections
          soft: '#4A524E', // body text
          muted: '#7A827E', // secondary text
        },
        line: '#E6E8E4', // hairline borders
        paper: '#F6F7F4', // alternate section background
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1240px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
      },
    },
  },
  plugins: [],
};

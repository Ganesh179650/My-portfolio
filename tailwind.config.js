/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#050508',
        'bg-primary': '#050508',
        'bg-secondary': '#0a0a12',
        'bg-surface': '#111118',
        'border-color': 'rgba(255, 255, 255, 0.07)',
        accent: {
          primary: '#4ade80',     /* Electric Green */
          cyan: '#38bdf8',        /* Cyan */
          pink: '#f472b6',        /* Pink */
          purple: '#8b5cf6',      /* Purple */
        },
        text: {
          primary: '#f0f0f8',     /* Soft White */
          muted: '#6b7280',       /* Text Muted */
          secondary: '#94a3b8',   /* Text Slate */
        }
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
}

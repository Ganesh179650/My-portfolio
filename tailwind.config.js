/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f172a',
        'bg-darkest': '#0f172a',
        'bg-dark': '#131c31',
        'bg-medium': '#1b2745',
        accent: {
          primary: '#00d9ff',
          secondary: '#7c3aed',
          highlight: '#22d3ee',
        },
        text: {
          primary: '#ffffff',
          secondary: '#94a3b8',
        }
      },
      boxShadow: {
        'clay-outer': '0 20px 40px rgba(0,0,0,0.25)',
        'clay-inner': 'inset 4px 4px 10px rgba(255,255,255,0.08)',
        'clay-depth': '0 8px 20px rgba(0,0,0,0.15)',
      },
      borderRadius: {
        'clay-card': '40px',
        'clay-board': '50px',
      }
    },
  },
  plugins: [],
}

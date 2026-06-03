/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#1E2328',
        'bg-darkest': '#1E2328',
        'bg-dark': '#2A3138',
        'bg-medium': '#3C434C',
        accent: {
          primary: '#00B4FF',     /* Electric Blue */
          secondary: '#FF8A00',   /* Warning Orange */
          highlight: '#00D26A',   /* Signal Green */
        },
        text: {
          primary: '#F5F7FA',     /* Soft White */
          secondary: '#C7CDD5',   /* Aluminum Gray */
        }
      },
      boxShadow: {
        'skeuo-outer': '0 15px 30px rgba(0,0,0,0.5)',
        'skeuo-inner': 'inset 0 1px 0 rgba(255,255,255,0.15)',
      },
      borderRadius: {
        'skeuo-card': '8px',
        'skeuo-board': '12px',
      }
    },
  },
  plugins: [],
}

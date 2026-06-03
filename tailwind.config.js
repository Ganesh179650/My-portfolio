/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary dark mode colors
        background: '#0a0e27',
        'text-primary': '#ffffff',
        'text-secondary': '#a0a9c3',
        'accent-primary': '#00d9ff',
        'accent-secondary': '#ff006e',
        
        // Glassmorphism colors
        'glass-bg': 'rgba(255, 255, 255, 0.15)',
        'glass-border': 'rgba(255, 255, 255, 0.3)',
        'glass-glow': 'rgba(0, 217, 255, 0.5)',
        
        // Claymorphism colors (earth tones)
        'clay-1-light': '#D4A574',
        'clay-1-dark': '#A67C52',
        'clay-2-light': '#E8956E',
        'clay-2-dark': '#C9713F',
        'clay-3-light': '#B89CC4',
        'clay-3-dark': '#8B6BA8',
        'clay-4-light': '#7BC67B',
        'clay-4-dark': '#4A8C4A',
        'clay-5-light': '#C9B896',
        'clay-5-dark': '#9D8B6F',
        
        // Neo brutalism colors
        'neo-black': '#000000',
        'neo-white': '#ffffff',
      },
      backgroundImage: {
        'liquid-gradient': 'linear-gradient(45deg, #00d9ff, #ff006e, #00d9ff)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'clay': '0 20px 40px rgba(0, 0, 0, 0.15), inset 0 -5px 10px rgba(0, 0, 0, 0.1)',
        'clay-hover': '0 10px 20px rgba(0, 0, 0, 0.2), inset 0 -3px 6px rgba(0, 0, 0, 0.15)',
        'skeuo': '8px 8px 16px rgba(0, 0, 0, 0.4), -4px -4px 12px rgba(255, 255, 255, 0.1)',
        'neo': '6px 6px 0px 0px #000000',
        'neo-hover': '3px 3px 0px 0px #000000',
        'neo-active': '0px 0px 0px 0px #000000',
      },
      backdropBlur: {
        'glass': '10px',
      },
      borderRadius: {
        'clay': '30px',
        'glass': '20px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'morph': 'morph 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        morph: {
          '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
        },
      },
    },
  },
  plugins: [],
}

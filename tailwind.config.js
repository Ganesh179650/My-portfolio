/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'nb-black':  '#0a0a0a',
        'nb-white':  '#f5f0e8',
        'nb-yellow': '#FFE600',
        'nb-pink':   '#FF2D78',
        'nb-blue':   '#00CFFF',
        'nb-green':  '#00FF94',
        'nb-orange': '#FF6B00',
        'nb-purple': '#9D00FF',
        // keep traffic lights for macOS windows if still used
        'traffic-red':    '#ff5f57',
        'traffic-yellow': '#ffbd2e',
        'traffic-green':  '#28c940',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body:    ['"Space Grotesk"', 'sans-serif'],
        mono:    ['"Space Mono"', 'monospace'],
      },
      boxShadow: {
        'nb':    '5px 5px 0px #0a0a0a',
        'nb-lg': '8px 8px 0px #0a0a0a',
        'nb-xl': '12px 12px 0px #0a0a0a',
        'nb-y':  '6px 6px 0px #FFE600',
        'nb-p':  '6px 6px 0px #FF2D78',
        'nb-b':  '6px 6px 0px #00CFFF',
        'nb-g':  '6px 6px 0px #00FF94',
      },
      animation: {
        'marquee-nb': 'marqueeNb 28s linear infinite',
        'fade-in':    'fadeIn 0.3s ease-out forwards',
      },
      keyframes: {
        marqueeNb: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#0B0C0E',
        panel: '#151719',
        panel2: '#1D2023',
        chrome1: '#F4F5F6',
        chrome2: '#C2C6CB',
        chrome3: '#83878D',
        accent: '#C9A968',
        accentBright: '#E4C787',
        textdim: '#8B909A',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      boxShadow: {
        plaque: '0 30px 70px rgba(0,0,0,0.5)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
}

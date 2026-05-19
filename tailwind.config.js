/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#050505',
        coal: '#0f0f0f',
        bone: '#f1f1ea',
        venom: '#3afc6a',
        toxic: '#a3ff12',
        acid: '#dcff00',
        chrome: '#c8c8c8',
        rust: '#ff4400',
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 22s linear infinite',
        marquee: 'marquee 40s linear infinite',
        'marquee-fast': 'marquee 22s linear infinite',
        'marquee-reverse': 'marquee-rev 36s linear infinite',
        'glow-pulse': 'glow-pulse 2.4s ease-in-out infinite',
        float: 'float 5s ease-in-out infinite',
        glitch: 'glitch 4s steps(1) infinite',
        scan: 'scan 3s linear infinite',
        flicker: 'flicker 4.5s infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-rev': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(-3deg)' },
          '50%': { transform: 'translateY(-22px) rotate(3deg)' },
        },
        glitch: {
          '0%, 92%, 100%': { transform: 'translate(0,0)' },
          '93%': { transform: 'translate(-2px, 1px) skewX(-2deg)' },
          '94%': { transform: 'translate(2px, -1px) skewX(2deg)' },
          '95%': { transform: 'translate(-1px, 2px)' },
          '96%': { transform: 'translate(0,0)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        flicker: {
          '0%, 18%, 22%, 25%, 53%, 57%, 100%': { opacity: '1' },
          '20%, 24%, 55%': { opacity: '0.4' },
        },
      },
    },
  },
  plugins: [],
};

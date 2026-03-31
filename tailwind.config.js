/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        teal: {
          DEFAULT: '#2BA8A0',
          dark: '#1d7870',
          light: '#4dc9c0',
        },
        charcoal: '#0b1513',
        dark: {
          DEFAULT: '#0f1c1a',
          2: '#132320',
          3: '#172826',
          4: '#1c2e2b',
        },
        silver: {
          DEFAULT: '#9EA8A7',
          light: '#C8D0CF',
        },
        gold: '#c9a96e',
        cream: '#f0f4f3',
      },
      animation: {
        'marquee': 'marquee 28s linear infinite',
        'float-1': 'float 4s ease-in-out infinite',
        'float-2': 'float 5s ease-in-out infinite 0.5s',
        'float-3': 'float 4.5s ease-in-out infinite 1s',
        'line-pulse': 'linePulse 6s ease-in-out infinite',
        'scroll-line': 'scrollLine 2s ease-in-out infinite',
        'hero-in': 'heroIn 1.2s cubic-bezier(0.22,1,0.36,1) forwards',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        linePulse: {
          '0%,100%': { opacity: '0.3', transform: 'scaleY(1)' },
          '50%': { opacity: '0.8', transform: 'scaleY(1.06)' },
        },
        scrollLine: {
          '0%,100%': { transform: 'scaleY(1)', opacity: '1' },
          '50%': { transform: 'scaleY(0.4)', opacity: '0.3' },
        },
        heroIn: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
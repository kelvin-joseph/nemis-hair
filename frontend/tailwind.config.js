/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: { DEFAULT: '#C9A84C', light: '#E8C97A', pale: '#F5E9C8' },
        dark: { DEFAULT: '#0A0A0A', 2: '#141414', 3: '#1C1C1C', 4: '#252525' },
        ivory: { DEFAULT: '#F5F0E8', 2: '#EAE4D8' },
        muted: { DEFAULT: '#888880', 2: '#666660' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans:  ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

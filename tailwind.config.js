/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#10231c',
        muted: '#4a5a54',
        line: '#d3ddd8',
        pine: { DEFAULT: '#0b4f3c', dark: '#083b2d', line: '#2b6b57' },
        mint: { DEFAULT: '#7fb8a2', light: '#d5e8e0' },
        sun: '#ffc94a',
      },
    },
  },
  plugins: [],
}

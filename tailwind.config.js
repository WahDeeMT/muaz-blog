/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: {
          primary: '#0a0a0a',
          secondary: '#111111',
        },
        accent: {
          yellow: '#ffd000',
        },
      },
      borderColor: {
        subtle: '#222222',
      },
      textColor: {
        primary: '#ffffff',
        secondary: '#d1d5db',
      },
      boxShadow: {
        'soft-xl': '0 24px 60px rgba(0,0,0,0.65)',
        'soft-card': '0 18px 40px rgba(0,0,0,0.55)',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
      },
      fontFamily: {
        sans: ['system-ui', 'SF Pro Text', 'Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

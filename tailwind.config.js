/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: '#0B0F1A',
        primary: '#00FFB2',
        secondary: '#3A86FF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          'from': { boxShadow: '0 0 10px #00FFB2, 0 0 20px #00FFB2' },
          'to': { boxShadow: '0 0 20px #00FFB2, 0 0 30px #00FFB2' },
        }
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
        'radial-glow': 'radial-gradient(circle at center, rgba(0, 255, 178, 0.15) 0%, transparent 70%)',
      }
    },
  },
  plugins: [],
}
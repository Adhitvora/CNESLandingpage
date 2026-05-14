/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#07111F',
        surface: '#0A1325',
        primary: '#D4AF37',
        'primary-light': '#F4D87A',
        'primary-dark': '#9F7A1C',
        text: '#F5F5F5',
        'text-muted': '#7E8799',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(to right, rgba(7,17,31,0.94) 0%, rgba(8,16,28,0.44) 100%)',
        'gold-gradient': 'linear-gradient(90deg, #F8E38A 0%, #E7C65C 25%, #D4AF37 50%, #F4D87A 75%, #FFF1B8 100%)',
      },
      fontFamily: {
        sans: ['var(--font-Poppins)', 'Poppins', 'Avenir Next', 'Segoe UI', 'sans-serif'],
        display: ['var(--font-Josefin)', 'Josefin Sans', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 16px 42px rgba(212, 175, 55, 0.18)',
        'glass': '0 18px 60px 0 rgba(2, 8, 18, 0.42)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: 1, boxShadow: '0 0 20px rgba(212, 175, 55, 0.3)' },
          '50%': { opacity: .7, boxShadow: '0 0 30px rgba(212, 175, 55, 0.5)' },
        }
      }
    },
  },
  plugins: [],
}

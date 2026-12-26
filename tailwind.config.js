/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#050505',
          secondary: '#101010',
          card: '#0a0a0c',
          cardHover: '#141418',
          border: 'rgba(212, 175, 55, 0.15)',
        },
        gold: {
          light: '#F5DE7A',
          DEFAULT: '#D4AF37',
          dark: '#AA820A',
          muted: '#8C7322',
        },
        amber: {
          DEFAULT: '#F5A623',
          glow: 'rgba(245, 166, 35, 0.3)',
        },
        surface: {
          gray: '#A0A0A0',
          muted: '#71717A',
          light: '#F4F4F5',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
        mono: ['Space Grotesk', 'monospace'],
      },
      boxShadow: {
        'gold-glow': '0 0 25px -5px rgba(212, 175, 55, 0.3)',
        'gold-glow-lg': '0 0 50px -10px rgba(212, 175, 55, 0.4)',
        'amber-glow': '0 0 30px -5px rgba(245, 166, 35, 0.35)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #F5A623 50%, #F5DE7A 100%)',
        'dark-gradient': 'linear-gradient(180deg, #050505 0%, #101010 100%)',
        'radial-gold': 'radial-gradient(circle at center, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}

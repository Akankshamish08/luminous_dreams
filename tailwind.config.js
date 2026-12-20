/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          50: '#FDFBF7',   // alabaster / warm ivory
          100: '#F7F3EB',  // soft cream
          200: '#EFE6D5',  // warm linen
          300: '#E2D1B8',  // pale champagne
          400: '#CDB18C',  // shimmering sand
          500: '#B89260',  // warm champagne gold
          600: '#9C7445',  // rich burnished gold
          700: '#7B5731',  // antique bronze
          800: '#543B21',  // deep espresso brown
          900: '#2F2012',  // dark mocha
          950: '#1A1108',  // obsidian onyx
        },
        champagne: {
          DEFAULT: '#D4AF37',
          light: '#EADBB6',
          dark: '#AA8222',
        },
        ivory: '#FAF7F2',
        cream: '#F4EFE6',
        charcoal: '#1E1E1E',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 10px 30px -10px rgba(184, 146, 96, 0.15)',
        'luxury-lg': '0 20px 40px -15px rgba(84, 59, 33, 0.18)',
        'card': '0 4px 20px rgba(0, 0, 0, 0.04)',
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #B89260 0%, #D4AF37 50%, #9C7445 100%)',
        'gradient-ivory': 'linear-gradient(180deg, #FDFBF7 0%, #F7F3EB 100%)',
      }
    },
  },
  plugins: [],
}


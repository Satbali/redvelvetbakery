/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        velvet: {
          50: '#FDF2F4',
          100: '#FCE7EA',
          200: '#F8CED6',
          300: '#F0A4B3',
          400: '#E26F87',
          500: '#C93B58',
          600: '#A82438',
          700: '#8C1D2F',
          800: '#6B1120',
          900: '#4A0B16',
          950: '#2E060D',
        },
        cream: {
          50: '#FEFCFA',
          100: '#FBF7F2',
          200: '#F4EDE4',
          300: '#E9DDD0',
          400: '#D8C5B2',
        },
        cocoa: {
          700: '#4E3438',
          800: '#331E22',
          900: '#231417',
          950: '#160B0D',
        },
        champagne: {
          300: '#E6CFA8',
          400: '#D7B57E',
          500: '#C99A5B',
          600: '#AA7D42',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'velvet': '0 20px 50px -15px rgba(107, 17, 32, 0.22)',
        'soft': '0 12px 32px -12px rgba(35, 20, 23, 0.08)',
        'card': '0 4px 24px -6px rgba(35, 20, 23, 0.06)',
      },
      animation: {
        'marquee': 'marquee 28s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}

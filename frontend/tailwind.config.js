/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        maroon: {
          DEFAULT: '#7F1D1D',
          hover: '#6B1717',
          rosewood: '#881337',
          tint: '#FDF2F4',
          soft: '#FBF5F5',
          border: '#EEDADA',
        },
        surface: {
          card: 'rgba(255, 255, 255, 0.9)',
          border: '#E8DFDF',
          hover: '#D8C5C5',
          text: '#1E1B1B',
          muted: '#6B5E5E',
        },
      },
      boxShadow: {
        clinical: '0 1px 2px rgba(127, 29, 29, 0.05)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

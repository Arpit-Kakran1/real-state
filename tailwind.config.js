/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f3f7ff',
          100: '#e4edff',
          500: '#2563eb',
          600: '#1d4ed8',
          700: '#1e40af'
        },
        accent: {
          500: '#f97316'
        }
      },
      boxShadow: {
        'soft-xl': '0 24px 60px rgba(15,23,42,0.6)'
      }
    }
  },
  plugins: []
};


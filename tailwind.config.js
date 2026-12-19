export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        graphite: {
          950: '#080b0f',
          900: '#0d1218',
          850: '#111820',
          800: '#16202a',
          700: '#223140'
        },
        ice: {
          300: '#9cc8ff',
          400: '#72adff',
          500: '#4b91f5'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};

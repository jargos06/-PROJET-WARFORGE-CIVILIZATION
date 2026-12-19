export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        graphite: {
          950: '#05070a',
          900: '#0a0f14',
          850: '#101820',
          800: '#17232e',
          700: '#26384a'
        },
        ice: {
          300: '#b9d7ff',
          400: '#82b7ff',
          500: '#4b91f5'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Rajdhani', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 45px rgba(75, 145, 245, 0.25)',
        panel: '0 24px 80px rgba(0, 0, 0, 0.45)'
      }
    }
  },
  plugins: []
};

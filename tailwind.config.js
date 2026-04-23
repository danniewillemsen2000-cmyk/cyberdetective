/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#080B0F',
        deep: '#0D1117',
        surface: '#161B22',
        elevated: '#21262D',
        border: '#30363D',
        cyan: {
          bright: '#00D4FF',
          mid: '#00A8CC',
          dim: '#0A3D4F',
        },
        threat: {
          red: '#FF4444',
          amber: '#FF8C00',
          dimred: '#2A1515',
          dimamber: '#2A1F0A',
        },
        text: {
          primary: '#E6EDF3',
          secondary: '#8B949E',
          tertiary: '#484F58',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

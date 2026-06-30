/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f7ff',
          100: '#b3e6ff',
          200: '#80d5ff',
          300: '#4dc4ff',
          400: '#1ab3ff',
          500: '#00a2ff',
          600: '#0082cc',
          700: '#006199',
          800: '#004066',
          900: '#002033',
        },
        accent: {
          50: '#e6fffe',
          100: '#b3fffc',
          200: '#80fffa',
          300: '#4dfff8',
          400: '#1afff6',
          500: '#00fff4',
          600: '#00ccc3',
          700: '#009992',
          800: '#006661',
          900: '#003331',
        },
        cyber: {
          dark: '#0a0e17',
          darker: '#060912',
          card: 'rgba(15, 23, 42, 0.7)',
          border: 'rgba(0, 162, 255, 0.2)',
          glow: 'rgba(0, 255, 244, 0.3)',
        },
        success: {
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
        },
        warning: {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        danger: {
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'scan': 'scan 8s linear infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0, 255, 244, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(0, 162, 255, 0.5)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
    },
  },
  plugins: [],
};

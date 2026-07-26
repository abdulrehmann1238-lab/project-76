/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FAF9F5',
          100: '#F4F2EB',
          200: '#E8E4D9',
          300: '#D5CFC0',
          400: '#B0A795',
          500: '#8C8270',
          600: '#686052',
          700: '#4A443A',
          800: '#2E2B25',
          900: '#1C1A17',
        },
        sand: {
          50: '#FDFBF7',
          100: '#F6F4EE',
          200: '#ECE8DD',
          300: '#E1DCD0',
          400: '#C8C1B2',
          500: '#A39C8C',
        },
        sage: {
          50: '#F5F8F5',
          100: '#EBF1EC',
          500: '#5C7C65',
          700: '#3D5444',
        },
        sky: {
          50: '#F2F7FA',
          100: '#EAF2F7',
          500: '#4A7A96',
          700: '#31546B',
        },
        coral: {
          50: '#FDF7F5',
          100: '#FBF0ED',
          500: '#D96B52',
          700: '#A44B36',
        },
        gold: {
          50: '#FDFCF7',
          100: '#FAF5EB',
          500: '#C8A468',
          700: '#94753F',
        },
        slate: {
          800: '#25282B',
          900: '#191C1E',
        }
      },
      fontFamily: {
        sans: ['Geist', 'Inter', 'SF Pro Display', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        mono: ['Geist Mono', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(0,0,0,0.03), 0 4px 12px rgba(0,0,0,0.02)',
        'elevated': '0 4px 20px -2px rgba(28,26,23,0.06), 0 2px 6px -1px rgba(28,26,23,0.04)',
        'floating': '0 20px 40px -8px rgba(28,26,23,0.08), 0 8px 16px -4px rgba(28,26,23,0.04)',
        'inner-glow': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.6)',
      },
      keyframes: {
        pulseGently: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.02)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        morphShape: {
          '0%': { borderRadius: '60% 40% 30% 70%/60% 30% 70% 40%' },
          '50%': { borderRadius: '30% 60% 70% 30%/50% 60% 30% 60%' },
          '100%': { borderRadius: '60% 40% 30% 70%/60% 30% 70% 40%' },
        }
      },
      animation: {
        'pulse-gently': 'pulseGently 4s ease-in-out infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'morph-shape': 'morphShape 12s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}

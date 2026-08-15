/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/renderer/**/*.{js,ts,jsx,tsx,html}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        wolfy: {
          primary: '#6C5CE7',
          secondary: '#A29BFE',
          accent: '#00CEC9',
          glow: '#74B9FF',
          warm: '#FDCB6E',
          danger: '#FF6B6B',
          surface: '#1A1A2E',
          'surface-light': '#16213E',
          text: '#E8E8E8',
          'text-muted': '#A0A0B0'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'breathe': 'breathe 4s ease-in-out infinite'
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: '0.6', filter: 'blur(8px)' },
          '50%': { opacity: '1', filter: 'blur(12px)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' }
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' }
        }
      },
      boxShadow: {
        'wolfy-glow': '0 0 20px rgba(108, 92, 231, 0.3)',
        'wolfy-glow-strong': '0 0 40px rgba(108, 92, 231, 0.5)'
      }
    }
  },
  plugins: []
}

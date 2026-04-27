/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'quiz-bg':      '#0f0f1a',
        'quiz-surface': '#1a1a2e',
        'quiz-primary': '#7c3aed',
        'quiz-accent':  '#a78bfa',
        'quiz-correct': '#10b981',
        'quiz-wrong':   '#ef4444',
        'quiz-text':    '#f8fafc',
        'quiz-muted':   '#94a3b8',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      keyframes: {
        'slide-in': {
          '0%':   { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shake: {
          '0%, 100%':   { transform: 'translateX(0)' },
          '20%, 60%':   { transform: 'translateX(-8px)' },
          '40%, 80%':   { transform: 'translateX(8px)' },
        },
        'flash-correct': {
          '0%, 100%': { backgroundColor: 'transparent' },
          '50%':      { backgroundColor: '#10b981' },
        },
        'flash-wrong': {
          '0%, 100%': { backgroundColor: 'transparent' },
          '50%':      { backgroundColor: '#ef4444' },
        },
        'pulse-badge': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%':      { transform: 'scale(1.1)' },
        },
      },
      animation: {
        'slide-in':      'slide-in 150ms ease-out',
        shake:           'shake 300ms ease-in-out',
        'flash-correct': 'flash-correct 400ms ease-in-out',
        'flash-wrong':   'flash-wrong 400ms ease-in-out',
        'pulse-badge':   'pulse-badge 1s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

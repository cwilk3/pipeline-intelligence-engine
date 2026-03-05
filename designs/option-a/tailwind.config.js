/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        terminal: {
          bg: '#0a0a0f',
          panel: '#111118',
          panel2: '#1a1a24',
          border: '#2a2a3a',
          blue: '#3b82f6',
          cyan: '#22d3ee',
          hot: '#ef4444',
          warm: '#f59e0b',
          cold: '#64748b',
          text: '#e2e8f0',
          muted: '#64748b',
          green: '#22c55e',
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        hot: '0 0 20px rgba(239,68,68,0.3)',
        warm: '0 0 20px rgba(245,158,11,0.3)',
        cold: '0 0 20px rgba(100,116,139,0.15)',
        blue: '0 0 20px rgba(59,130,246,0.3)',
      }
    },
  },
  plugins: [],
}
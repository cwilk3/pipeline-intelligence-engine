/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bold: {
          bg: '#0f0f1a',
          bg2: '#13131f',
          glass: 'rgba(255,255,255,0.05)',
          border: 'rgba(255,255,255,0.1)',
          borderBright: 'rgba(255,255,255,0.2)',
          text: '#f1f5f9',
          muted: '#94a3b8',
          purple: '#7c3aed',
          blue: '#3b82f6',
          teal: '#0d9488',
          cyan: '#06b6d4',
          hot: '#f43f5e',
          hotDark: '#9f1239',
          warm: '#f59e0b',
          warmDark: '#92400e',
          cold: '#60a5fa',
          coldDark: '#1e3a5f',
          green: '#34d399',
        }
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)',
        'gradient-teal': 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)',
        'gradient-hot': 'linear-gradient(135deg, #f43f5e 0%, #f97316 100%)',
        'gradient-warm': 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
        'gradient-cold': 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(59,130,246,0.15) 100%)',
      },
      backdropBlur: {
        glass: '16px',
      },
    },
  },
  plugins: [],
}
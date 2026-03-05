/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        editorial: {
          bg: '#ffffff',
          bg2: '#f8f9fa',
          bg3: '#f1f3f5',
          border: '#e5e7eb',
          indigo: '#4f46e5',
          stone: '#a8a29e',
          text: '#111827',
          muted: '#6b7280',
          hot: '#dc2626',
          hotBg: '#fef2f2',
          hotBorder: '#fecaca',
          warm: '#d97706',
          warmBg: '#fffbeb',
          warmBorder: '#fde68a',
          cold: '#2563eb',
          coldBg: '#eff6ff',
          coldBorder: '#bfdbfe',
          green: '#16a34a',
          greenBg: '#f0fdf4',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
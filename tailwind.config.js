/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Tokens semánticos (compatibles con light y dark vía clases dark:)
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        border: 'var(--border-color)',
        'text-main': 'var(--text-main)',
        'text-secondary': 'var(--text-secondary)',
        'brand-primary': 'var(--brand-primary)',
        'brand-accent': 'var(--brand-accent)',
      },
      keyframes: {
        themeSpin: {
          '0%': { transform: 'rotate(-35deg) scale(0.85)', opacity: '0.4' },
          '100%': { transform: 'rotate(0deg) scale(1)', opacity: '1' },
        },
      },
      animation: {
        'theme-spin': 'themeSpin 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};

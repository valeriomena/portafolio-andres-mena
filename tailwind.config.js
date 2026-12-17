/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#1E3A8A', // Azul profundo sobrio
          accent: '#0F766E',  // Teal oscuro (solo CTA principal, métricas y activos)
          'accent-hover': '#0D625C',
        },
        text: {
          main: '#0F172A',      // Carbón principal
          secondary: '#475569', // Gris pizarra secundario
        },
        canvas: '#FFFFFF',      // Fondo general
        surface: '#F8FAFC',     // Fondo tarjetas
        border: '#E2E8F0',      // Bordes 1px
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgba(15, 23, 42, 0.04)',
      },
      borderRadius: {
        lg: '8px',
        xl: '12px',
      },
    },
  },
  plugins: [],
};

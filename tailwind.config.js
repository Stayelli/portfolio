/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--rgb-canvas) / <alpha-value>)',
        surface: 'rgb(var(--rgb-surface) / <alpha-value>)',
        elevated: 'rgb(var(--rgb-elevated) / <alpha-value>)',
        ink: {
          DEFAULT: 'rgb(var(--rgb-ink) / <alpha-value>)',
          secondary: 'rgb(var(--rgb-ink-secondary) / <alpha-value>)',
          muted: 'rgb(var(--rgb-ink-muted) / <alpha-value>)',
        },
        tally: 'rgb(var(--rgb-tally) / <alpha-value>)',
        ember: 'rgb(var(--rgb-ember) / <alpha-value>)',
        live: 'rgb(var(--rgb-live) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Inter Tight"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        frame: '2px',
        control: '4px',
      },
      transitionTimingFunction: {
        cinema: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      maxWidth: {
        editorial: '1440px',
      },
      boxShadow: {
        panel: '0 24px 48px -24px rgba(0, 0, 0, 0.85)',
        tally: '0 0 0 1px rgba(240, 90, 40, 0.35), 0 12px 32px -12px rgba(200, 40, 29, 0.45)',
      },
    },
  },
  plugins: [],
};
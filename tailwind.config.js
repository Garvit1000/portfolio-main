/** @type {import('tailwindcss').Config} */
// Colours, type, radii and shadows all come from src/styles/tokens.css
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-body)'],
        display: ['var(--font-display)'],
      },
      colors: {
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        'surface-2': 'var(--color-surface-2)',
        ink: 'var(--color-ink)',
        muted: 'var(--color-muted)',
        line: 'var(--color-line)',
        accent: 'var(--color-accent)',
        'on-accent': 'var(--color-on-accent)',
        material: 'var(--color-material)',
        dark: 'var(--color-dark)',
      },
      fontSize: {
        caption: 'var(--t-caption)',
        small: 'var(--t-small)',
        body: 'var(--t-body)',
        lead: 'var(--t-lead)',
        h3: 'var(--t-h3)',
        h2: 'var(--t-h2)',
        display: 'var(--t-display)',
      },
      borderRadius: {
        sm: 'var(--r-sm)',
        md: 'var(--r-md)',
        lg: 'var(--r-lg)',
        xl: 'var(--radius-xl)',
      },
      boxShadow: {
        1: 'var(--shadow-1)',
        2: 'var(--shadow-2)',
        3: 'var(--shadow-3)',
      },
      spacing: {
        's1': 'var(--s-1)', 's2': 'var(--s-2)', 's3': 'var(--s-3)', 's4': 'var(--s-4)', 's5': 'var(--s-5)',
        's6': 'var(--s-6)', 's7': 'var(--s-7)', 's8': 'var(--s-8)', 's9': 'var(--s-9)', 's10': 'var(--s-10)',
      },
      maxWidth: {
        container: 'var(--container)',
      },
      transitionTimingFunction: {
        'out-strong': 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        // Reference high-contrast palette (portafolio-phi-dusky-51.vercel.app)
        'ref-black': '#000000',
        'ref-light': '#fafafa',
        'ref-void': '#090214',
        'ref-plum': '#1a0833',
        'ref-blueprint-start': '#130b30',
        'ref-blueprint-mid': '#1e104b',
        'ref-blueprint-end': '#0c183d',
        'ref-whatsapp': '#25D366',
        // Per-project card themes
        'card-violet-bg': '#170B2F',
        'card-violet-from': '#7C3AED',
        'card-emerald-bg': '#022019',
        'card-emerald-from': '#059669',
        'card-blue-bg': '#081326',
        'card-blue-from': '#1D4ED8',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          '"Liberation Mono"',
          '"Courier New"',
          'monospace',
        ],
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '6px',
        md: '8px',
        lg: '10px',
        xl: '12px',
        '2xl': '16px',
        '3xl': '24px',
        full: '9999px',
      },
    },
  },
  plugins: [],
};

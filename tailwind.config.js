/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        // spaportv2 Art Deco palette
        'deco-black': '#0B0A0D',
        'deco-surface': '#141118',
        'deco-surface-elevated': '#1C1622',
        'deco-magenta': '#096965',
        'deco-magenta-deep': '#05444A',
        'deco-magenta-bright': '#2DD4BF',
        'deco-gold': '#D4AF37',
        'deco-ochre': '#B8860B',
        'deco-gold-soft': '#FAF0C8',
        'deco-ivory': '#FBF7F4',
        'deco-muted': '#CBE5E6',
        'deco-border-gold': '#7D6320',
        'deco-success': '#34D399',
        // Legacy v1 tokens — remove once every component migrates (end of T4)
        ink: '#0f172a',
        muted: '#475569',
        accent: '#2563eb',
      },
      fontFamily: {
        display: ['"Cinzel"', 'serif'],
        headline: ['"Cinzel"', 'serif'],
        title: ['"Commissioner"', 'sans-serif'],
        body: ['"Commissioner"', 'sans-serif'],
        label: ['"Commissioner"', 'sans-serif'],
        mono: ['"Red Hat Mono"', 'monospace'],
      },
      fontSize: {
        'display-lg': ['60px', { lineHeight: '66px', letterSpacing: '1px', fontWeight: '700' }],
        'display-lg-mobile': [
          '32px',
          { lineHeight: '38px', letterSpacing: '0.5px', fontWeight: '700' },
        ],
        'display-md': ['42px', { lineHeight: '48px', letterSpacing: '0.5px', fontWeight: '700' }],
        'display-md-mobile': [
          '28px',
          { lineHeight: '34px', letterSpacing: '0.25px', fontWeight: '700' },
        ],
        'headline-lg': ['34px', { lineHeight: '42px', letterSpacing: '0.5px', fontWeight: '700' }],
        'headline-lg-mobile': [
          '24px',
          { lineHeight: '30px', letterSpacing: '0.25px', fontWeight: '700' },
        ],
        'headline-md': ['24px', { lineHeight: '30px', letterSpacing: '0.25px', fontWeight: '700' }],
        'title-lg': ['20px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '600' }],
        'body-lg': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['14px', { lineHeight: '21px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.4px', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.8px', fontWeight: '600' }],
        'mono-sm': ['12px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '500' }],
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        section: '80px',
        'page-margin': '24px',
      },
      borderRadius: {
        sm: '2px',
        DEFAULT: '4px',
        md: '6px',
        lg: '8px',
        xl: '12px',
        full: '9999px',
      },
      transitionDuration: {
        'state-change': '150ms',
      },
      keyframes: {
        'logo-scroll': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'logo-scroll': 'logo-scroll 60s linear infinite',
      },
    },
  },
  plugins: [],
}

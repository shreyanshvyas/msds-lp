import type { Config } from 'tailwindcss';

// edept brand tokens (from edept-brand-guidelines skill).
const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        edept: {
          dark: '#12539F',
          light: '#FFFFFF',
          'light-blue': '#C5DAF1',
          'light-gray': '#E5E7EB',
          orange: '#EDA130',
          red: '#B80F0A',
        },
        // Decorative flag-accent tones, used only as subtle background washes
        // on the two-track curriculum cards — not literal flag reproductions.
        flag: {
          'in-saffron': '#FF9933',
          'in-green': '#138808',
          'us-navy': '#0A3161',
          'us-red': '#B31942',
        },
      },
      fontFamily: {
        heading: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Slightly larger base body copy than Tailwind's defaults so
        // paragraph text is comfortably readable on large desktop screens.
        base: ['1.0625rem', { lineHeight: '1.7' }], // ~17px
        lg: ['1.1875rem', { lineHeight: '1.7' }], // ~19px
        xl: ['1.3125rem', { lineHeight: '1.65' }],
      },
      maxWidth: {
        content: '90rem', // ~1440px — wider "big desktop" container per feedback
      },
      boxShadow: {
        card: '0 10px 40px -12px rgba(18, 83, 159, 0.18)',
        'card-lg': '0 25px 60px -15px rgba(18, 83, 159, 0.25)',
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(180deg, rgba(10,25,46,0.15) 0%, rgba(10,25,46,0.55) 55%, rgba(10,25,46,0.92) 100%)',
        'brand-gradient': 'linear-gradient(135deg, #12539F 0%, #0B3A73 100%)',
        'flag-in': 'linear-gradient(135deg, rgba(255,153,51,0.16) 0%, rgba(255,255,255,0) 45%, rgba(19,136,8,0.14) 100%)',
        'flag-us': 'linear-gradient(135deg, rgba(179,25,66,0.14) 0%, rgba(255,255,255,0) 45%, rgba(10,49,97,0.16) 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', md: '2rem', lg: '3rem' },
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        ink: {
          50: '#f5f6f8',
          100: '#e7eaef',
          300: '#9aa4b2',
          500: '#525a69',
          700: '#2a3140',
          900: '#0b0d12',
        },
        accent: {
          DEFAULT: '#ff5b3a',
          soft: '#ffd9cf',
          ink: '#7a1b00',
        },
        signal: {
          DEFAULT: '#1f7aff',
          ink: '#0a3a8a',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'display-2xl': ['clamp(3rem, 6vw + 1rem, 6.5rem)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'display-xl': ['clamp(2.25rem, 4vw + 0.5rem, 4.5rem)', { lineHeight: '1.02', letterSpacing: '-0.025em' }],
        'display-lg': ['clamp(1.75rem, 2.5vw + 0.5rem, 3rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
      },
      spacing: {
        section: 'clamp(4rem, 8vw, 9rem)',
        gutter: 'clamp(1rem, 2vw, 2rem)',
      },
      maxWidth: {
        prose: '68ch',
        measure: '52ch',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-out-quint': 'cubic-bezier(0.83, 0, 0.17, 1)',
      },
      keyframes: {
        reveal: {
          '0%': { opacity: '0', transform: 'translate3d(0, 16px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        reveal: 'reveal 700ms cubic-bezier(0.16, 1, 0.3, 1) both',
        shimmer: 'shimmer 1.4s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;

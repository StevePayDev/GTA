import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '1.25rem',
      screens: { '2xl': '1440px' },
    },
    extend: {
      colors: {
        // Base neutrals — warm near-black, not pure black
        ink: {
          950: '#07030b',
          900: '#0c0714',
          800: '#14102a',
          700: '#1d1838',
          600: '#2a2450',
          500: '#3d3670',
        },
        // Vice City neon palette
        neon: {
          pink: '#ff2e93',    // dominant accent
          magenta: '#ff5ac8',
          cyan: '#22e9ff',    // secondary accent
          violet: '#8a2be2',
          amber: '#ffb347',   // warnings / rarity
          lime: '#b8ff3d',    // success / new
        },
        // Semantic
        surface: {
          DEFAULT: '#0c0714',
          raised: 'rgba(255, 255, 255, 0.04)',
          glass: 'rgba(20, 16, 42, 0.55)',
          border: 'rgba(255, 46, 147, 0.18)',
        },
      },
      fontFamily: {
        // Loaded via next/font in layout.tsx
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui'],
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 8vw, 6.5rem)', { lineHeight: '0.95', letterSpacing: '-0.03em', fontWeight: '800' }],
        'display-lg': ['clamp(2.25rem, 5vw, 4rem)', { lineHeight: '1', letterSpacing: '-0.025em', fontWeight: '800' }],
        'display-md': ['clamp(1.75rem, 3vw, 2.5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '700' }],
      },
      backgroundImage: {
        'grid-neon':
          'linear-gradient(rgba(255, 46, 147, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 233, 255, 0.06) 1px, transparent 1px)',
        'radial-glow':
          'radial-gradient(60% 50% at 50% 0%, rgba(255, 46, 147, 0.25) 0%, rgba(12, 7, 20, 0) 60%)',
        'sunset':
          'linear-gradient(180deg, #ff2e93 0%, #ff5ac8 35%, #ffb347 70%, #22e9ff 100%)',
      },
      boxShadow: {
        'neon-pink': '0 0 0 1px rgba(255, 46, 147, 0.5), 0 8px 32px -8px rgba(255, 46, 147, 0.5)',
        'neon-cyan': '0 0 0 1px rgba(34, 233, 255, 0.5), 0 8px 32px -8px rgba(34, 233, 255, 0.5)',
        'glass': '0 1px 0 0 rgba(255, 255, 255, 0.06) inset, 0 24px 48px -24px rgba(0, 0, 0, 0.6)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'reveal': 'reveal 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
export default config;

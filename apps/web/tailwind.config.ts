import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './hooks/**/*.{ts,tsx}', './store/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-green': '#00FF9D',
        'brand-blue': '#00A3FF',
        obsidian: '#0A0A0A',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['var(--font-jetbrains)', 'JetBrains Mono', 'ui-monospace', 'SFMono-Regular'],
      },
      keyframes: {
        terminalType: {
          '0%': { width: '0' },
          '80%': { width: '18ch' },
          '100%': { width: '18ch' },
        },
      },
      animation: {
        terminalType: 'terminalType 3.5s steps(18, end) infinite alternate',
      },
      boxShadow: {
        greenGlow: '0 0 28px rgba(0, 255, 157, 0.25)',
        blueGlow: '0 0 28px rgba(0, 163, 255, 0.20)',
      },
    },
  },
  plugins: [],
};

export default config;
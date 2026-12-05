import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#0C0E12',
        surface: '#12161D',
        surfaceHover: '#171C25',
        rule: '#222834',
        ruleSubtle: '#191E28',
        copper: {
          DEFAULT: '#D4845A',
          soft: 'rgba(212, 132, 90, 0.14)',
          border: 'rgba(212, 132, 90, 0.34)',
        },
        jade: {
          DEFAULT: '#3FB984',
          soft: 'rgba(63, 185, 132, 0.12)',
        },
        ink: {
          primary: '#EAECEF',
          secondary: '#8E96A4',
          muted: '#596170',
        },
      },
      fontFamily: {
        sans: ['var(--font-plex-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-plex-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config

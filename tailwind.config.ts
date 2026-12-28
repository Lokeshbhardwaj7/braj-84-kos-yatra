import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#FCF7EC',
          100: '#F7EEDF',
          200: '#EFE1C6',
          300: '#E2CCA4',
          400: '#D2B37D',
        },
        sindoor: {
          600: '#8A1C24',
          700: '#78131A',
          800: '#661016',
          900: '#4C0B10',
        },
        brass: {
          400: '#CFA455',
          500: '#B08436',
          600: '#936B24',
          700: '#745218',
        },
        peacock: {
          600: '#1D5C67',
          700: '#13424B',
          800: '#0E3138',
        },
        peepal: {
          600: '#3B7356',
          700: '#2D5A43',
        },
        lotus: {
          300: '#E3AAAD',
          400: '#D48B8E',
        },
        ink: {
          800: '#3A1F1B',
          900: '#2A1310',
        },
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        devanagari: ['var(--font-tiro-hindi)', 'var(--font-noto-devanagari)', 'serif'],
        sans: ['var(--font-inter)', 'var(--font-noto-devanagari)', 'system-ui', 'sans-serif'],
        hiSans: ['var(--font-noto-devanagari)', 'var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        patrika: '0 10px 35px -10px rgba(76, 11, 16, 0.12), 0 2px 8px rgba(176, 132, 54, 0.08)',
        'patrika-lg': '0 24px 60px -20px rgba(76, 11, 16, 0.2), 0 4px 16px rgba(176, 132, 54, 0.12)',
      },
    },
  },
  plugins: [],
};

export default config;

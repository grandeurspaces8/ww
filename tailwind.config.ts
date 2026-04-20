import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-cairo)', 'Cairo', 'sans-serif'],
      },
      colors: {
        gold: {
          DEFAULT: '#C9A96E',
          light: '#DFC48F',
          dark: '#A8803E',
        },
        navy: {
          DEFAULT: '#0A1628',
          light: '#122040',
        },
        cream: '#F8F4EE',
      },
    },
  },
  plugins: [],
}

export default config

import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'prison': {
          dark: '#1a1a1a',
          gray: '#2d2d2d',
          orange: '#ff6b35',
          blue: '#1e3a8a',
          steel: '#4a5568',
          rust: '#b91c1c'
        }
      },
      fontFamily: {
        'prison': ['Arial', 'sans-serif'],
      },
      backgroundImage: {
        'prison-bars': "url('/images/prison-bars.jpg')",
        'fox-river': "url('/images/fox-river.jpg')",
      }
    },
  },
  plugins: [],
}

export default config

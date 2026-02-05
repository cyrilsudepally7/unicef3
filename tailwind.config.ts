import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        unicef: {
          blue: '#1CABE2',
          'blue-dark': '#0C7FB0',
          'blue-darker': '#00587A',
          'blue-light': '#80D5F0',
          'blue-lighter': '#E8F7FC',
          'blue-tint': '#F4FBFE',
        },
        text: {
          primary: '#0B1220',
          secondary: '#516173',
          muted: '#7A8999',
        },
        border: {
          DEFAULT: 'rgba(13, 35, 60, 0.10)',
          strong: 'rgba(13, 35, 60, 0.18)',
        },
      },
      fontFamily: {
        serif: ['Libre Baskerville', 'Georgia', 'serif'],
        sans: ['Source Sans 3', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config

import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        base: '#FAF9F6',
        raised: '#FFFFFF',
        accent: '#f97316',
        'accent-hover': '#ea580c',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
      },
      maxWidth: {
        'content': '1080px',
      },
      spacing: {
        '18': '72px',
        '22': '88px',
      }
    },
  },
  plugins: [],
}
export default config
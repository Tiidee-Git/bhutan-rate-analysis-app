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
        bhutan: {
          primary: '#1a1a1a',
          secondary: '#d4a574',
          accent: '#c60c30',
        },
      },
    },
  },
  plugins: [],
}
export default config

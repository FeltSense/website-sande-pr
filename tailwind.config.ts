import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F0F4F8',
          100: '#D9E5EF',
          200: '#B3CBDF',
          300: '#8DB1CF',
          400: '#6797BF',
          500: '#4A7BA7',
          600: '#3C6288',
          700: '#2E4A66',
          800: '#203244',
          900: '#121A22',
        },
        secondary: {
          50: '#F5F3F0',
          100: '#E8E3DB',
          200: '#D1C7B7',
          300: '#BAAB93',
          400: '#A38F6F',
          500: '#87745B',
          600: '#6C5D49',
          700: '#514637',
          800: '#362F25',
          900: '#1B1713',
        },
        accent: {
          50: '#F4F6F3',
          100: '#E5EBE3',
          200: '#CBD7C7',
          300: '#B1C3AB',
          400: '#97AF8F',
          500: '#7A9572',
          600: '#62775B',
          700: '#4A5944',
          800: '#313B2D',
          900: '#191E16',
        },
      },
    },
  },
  plugins: [],
};

export default config;

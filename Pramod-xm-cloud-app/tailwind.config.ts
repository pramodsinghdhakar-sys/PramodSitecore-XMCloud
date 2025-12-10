import type { Config } from 'tailwindcss';
import animatePlugin from 'tailwindcss-animate';

export default {
  content: ['./src/**/*.{ts,tsx}', './.storybook/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Suisse Intl', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['Suisse Intl', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ["'suisse_intlbold'", "'Suisse Intl'", "'Helvetica Neue'", 'Arial', 'sans-serif'],
      },
      fontWeight: {
        light: '300', // font-light -> Suisse Intl Light
        normal: '400', // font-normal -> Suisse Intl Regular
        medium: '500', // font-medium -> Suisse Intl Medium
        semibold: '600', // font-semibold -> Suisse Intl Semibold
        bold: '700', // font-bold -> Suisse Intl Bold
      },
    },
  },
  plugins: [animatePlugin],
} satisfies Config;

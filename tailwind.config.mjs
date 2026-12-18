/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        neon: {
          DEFAULT: '#39FF14',
          dim: '#2DD408',
          dark: '#1A8A0A',
        },
        surface: {
          light: '#FAFAFA',
          white: '#FFFFFF',
          dark: '#0D1117',
          'dark-light': '#161B22',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'neon': '0 0 5px #39FF14, 0 0 10px #39FF14, 0 0 20px #39FF14',
        'neon-sm': '0 0 3px #39FF14, 0 0 6px #39FF14',
        'neon-lg': '0 0 10px #39FF14, 0 0 20px #39FF14, 0 0 40px #39FF14',
      },
      typography: (theme) => ({
        invert: {
          css: {
            '--tw-prose-body': theme('colors.gray.300'),
            '--tw-prose-headings': theme('colors.white'),
            '--tw-prose-links': theme('colors.neon.DEFAULT'),
            '--tw-prose-bold': theme('colors.white'),
            '--tw-prose-code': theme('colors.neon.DEFAULT'),
            '--tw-prose-pre-bg': theme('colors.surface.dark'),
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};

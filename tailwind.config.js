/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#1A1B2E',
          deep: '#0F1019',
          mid: '#242542',
          light: '#2D2E52',
        },
        violet: {
          DEFAULT: '#7C3AED',
          light: '#A78BFA',
          dim: 'rgba(124, 58, 237, 0.15)',
        },
        amber: {
          DEFAULT: '#F59E0B',
          dim: 'rgba(245, 158, 11, 0.15)',
        },
        pearl: {
          DEFAULT: '#F8FAFC',
          dim: 'rgba(248, 250, 252, 0.06)',
          mid: 'rgba(248, 250, 252, 0.12)',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'slide-left': 'slideFromLeft 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-right': 'slideFromRight 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideFromBottom 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-scale': 'fadeInScale 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
};
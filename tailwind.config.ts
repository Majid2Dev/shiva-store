import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Lahzeh', 'system-ui', 'sans-serif'],
      },
      colors: {
        coral: {
          DEFAULT: '#e06d69',
          hover: '#d45853',
          deep: '#e0556b',
          dark: '#c94459',
        },
        navy: {
          DEFAULT: '#1d2d4f',
          deep: '#141a30',
          soft: '#2a335c',
        },
        sand: '#f4f4f6',
      },
      maxWidth: {
        '8xl': '1320px',
        '9xl': '1400px',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        floaty: 'floaty 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;

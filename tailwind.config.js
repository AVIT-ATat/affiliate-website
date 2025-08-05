/** @type {import('tailwindcss').Config} */
module.exports = {
  safelist: [
    'animate-blob1',
    'animate-blob2',
    'animate-blob3',
    'blur-3xl',
    'bg-gradient-to-br',
    'bg-gradient-to-tl',
    'from-blue-500',
    'via-sky-400',
    'to-cyan-300',
    'from-fuchsia-500',
    'via-purple-400',
    'to-indigo-400',
    'from-amber-400',
    'via-pink-400',
    'to-rose-400',
  ],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#000000',
        'primary-dark': '#222222',
        'secondary-dark': '#222222',
        navy: {
          900: '#000000',
        },
        background: '#ffffff',
        foreground: '#000000',
        white: '#ffffff',
        black: '#000000',
      },
      keyframes: {
        fadeSlide: {
          '0%': { opacity: '0', transform: 'translateX(10%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        }
      },
      animation: {
        fadeSlide: 'fadeSlide 0.5s ease-out forwards',
      },
      transformStyle: {
        'preserve-3d': 'preserve-3d',
      },
      backfaceVisibility: {
        'hidden': 'hidden',
      },
      perspective: {
        '1000': '1000px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/aspect-ratio'),
    function({ addUtilities }) {
      addUtilities({
        '.rotate-y-180': {
          transform: 'rotateY(180deg)',
        },
        '.transform-style-preserve-3d': {
          transformStyle: 'preserve-3d',
        },
        '.backface-hidden': {
          backfaceVisibility: 'hidden',
        },
        '.perspective-1000': {
          perspective: '1000px',
        },
      })
    }
  ],
}

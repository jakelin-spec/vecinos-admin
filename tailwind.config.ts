import type { Config } from 'tailwindcss'

export default <Config>{
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{js,ts}',
    './plugins/**/*.{js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          DEFAULT: '#1D142D',
          card: '#141429',
        },
        purple: {
          DEFAULT: '#7B61FF',
          light: '#9985FF',
          soft: '#AF9FFF',
          deep: '#4A3A99',
          hover: '#8955FF',
        },
        accent: {
          yellow: '#FCFF52',
          green: '#28C76F',
        },
        gray: {
          muted: '#70718A',
          bg: '#FAFAFD',
        },
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '20px',
        '4xl': '30px',
      },
    },
  },
  plugins: [],
}

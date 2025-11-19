/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      typography: (theme) => ({
        DEFAULT: {
          css: {
            'h1, h2, h3, h4, h5, h6': {
              color: theme('colors.gray.800'),
              fontWeight: theme('fontWeight.bold'),
            },
            'h1': {
              fontSize: theme('fontSize.4xl'),
            },
            'h2': {
              fontSize: theme('fontSize.3xl'),
            },
            'h3': {
              fontSize: theme('fontSize.2xl'),
            },
            'h4': {
              fontSize: theme('fontSize.xl'),
            },
            'h5': {
              fontSize: theme('fontSize.lg'),
            },
            'h6': {
              fontSize: theme('fontSize.base'),
            },
          },
        },
      }),
      screens: {
        'sm': '738px',
        'md': '1024px',
        'lg': '1366px',
        'smm':'612px',
      },
      flex: {
        '1': '1 1 0%',
        '2': '2 2 0%',
        '2.5': '2.5 2.5 0%',
        '3': '3 3 0%',
      },
      colors:{
        'a':'#e2efde',
        'b':'#ac80a0',
        'c':'#B88FB3',
        'd':'#E6E6FA',
        'e':'#BB9AB1',
        'lightColor':'#e0e0e0',
        'f':'#16a085',
        'g':'#F7F7F7',
      },
      width:{
        '120':'120%', 
      },
    },
  },
  plugins: [],
}

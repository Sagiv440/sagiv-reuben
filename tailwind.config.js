// Colours are CSS variables so light and dark mode share the same class names.
// Change the values in src/index.css.
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        panel: 'var(--panel)',
        line: 'var(--line)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        link: 'var(--link)',
        brand: '#36b9dc',
        deep: '#06222e',
      },
      fontFamily: {
        sans: ['Rubik', 'system-ui', 'sans-serif'],
      },
      screens: {
        xs: '450px',
      },
    },
  },
  plugins: [],
};

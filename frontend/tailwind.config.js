export default {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: 'rgb(var(--bg-rgb) / <alpha-value>)',
        creamtext: 'rgb(var(--cream-text-rgb) / <alpha-value>)',
        card: 'rgb(var(--card-rgb) / <alpha-value>)',
        sunlit: 'var(--sunlit)',
        butter: 'var(--butter)',
        ochre: 'var(--ochre)',
        deep: 'rgb(var(--deep-rgb) / <alpha-value>)',
        leaf: 'var(--leaf)',
        tomato: 'var(--tomato)',
        crimson: 'var(--crimson)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
      },
      fontFamily: {
        heading: ['var(--font-fredoka)', 'sans-serif'],
        sans: ['var(--font-nunito)', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 26px var(--shadow)',
      },
    },
  },
  plugins: [],
}

/** Neo-Market design tokens. The only place raw color values live. */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink:       '#0F2A1D', // text, outlines, dark sections, sidebar
        cream:     '#F4EBDD', // page background
        paper:     '#FBF6EE', // cards
        saffron:   '#F2B233', // primary buttons, highlights
        tomato:    '#C2381F', // accent words, urgent tags, CTA section (white text on it)
        pistachio: '#B9D98A',
        mint:      '#D9EBBF',
        blush:     '#F6C9C0',
        butter:    '#F8DC9A',
        plum:      '#5B2A4A', // "How it works" section
        muted:     '#3B5246', // secondary text
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      boxShadow: {
        hard: '4px 4px 0 #0F2A1D',
        'hard-lg': '8px 8px 0 #0F2A1D',
        'hard-xl': '10px 10px 0 #0F2A1D',
        'hard-auth': '14px 14px 0 #0F2A1D',
        sticker: '2px 2px 0 #0F2A1D',
        'hard-saffron': '4px 4px 0 #F2B233',
        'hard-lg-saffron': '8px 8px 0 #F2B233',
        'hard-blush': '4px 4px 0 #F6C9C0',
        'hard-lg-blush': '8px 8px 0 #F6C9C0',
        'hard-cream': '3px 3px 0 #F4EBDD',
      },
      letterSpacing: {
        headline: '-0.04em',
      },
      outlineWidth: {
        3: '3px',
      },
      backgroundImage: {
        dots: 'radial-gradient(#0F2A1D 1.2px, transparent 1.4px)',
        'dots-light': 'radial-gradient(rgba(244, 235, 221, 0.22) 1.4px, transparent 1.6px)',
      },
      backgroundSize: {
        dots: '22px 22px',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'marquee-fast': 'marquee 26s linear infinite',
        'spin-slow': 'spin 18s linear infinite',
      },
    },
  },
  plugins: [],
}

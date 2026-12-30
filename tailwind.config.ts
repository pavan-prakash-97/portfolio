import type { Config } from 'tailwindcss'

/**
 * Tailwind v4 reads this file through the `@config` directive in src/index.css.
 * The palette is intentionally strict: crimson background, jet black, pure white.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        crimson: '#B8201B', // Primary background — Deep Crimson Red
        jet: '#050202', // Primary text & silhouette — Jet Black
        paper: '#FFFFFF', // Secondary text & icons — Pure White
        peach: '#FCE1D6', // Skin highlight — Soft Peach
        rose: '#C75852', // Skin midtone / shadow — Warm Rose / Terracotta
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        sans: ['"Space Grotesk Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        shell: '1320px',
      },
      boxShadow: {
        card: '0 24px 60px -24px rgba(5, 2, 2, 0.65)',
      },
    },
  },
} satisfies Config

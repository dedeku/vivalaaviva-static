/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Viva la Aviva brand colors - from React redesign
        'aviva': {
          'pink': '#E88B7D',        // Primary pink/coral
          'pink-light': '#F9CFCC',  // Light pink background
          'pink-dark': '#d67a6c',   // Darker pink hover
          'rose': '#FDE8E4',        // Rose/peach background
          'cream': '#fdfbfb',       // Cream white background
          'text': '#3d3d3d',        // Main text color
          'text-light': '#6b6b6b',  // Light text
          'heading': '#2d2d2d',     // Headings
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

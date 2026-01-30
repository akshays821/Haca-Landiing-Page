/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // I'll add some custom colors if needed later, for now standard is fine.
        // Based on "Aesthetics", I should probably add some sleek dark mode colors if not using standard slate/gray.
        // User asked for "Dark overlay", "Premium designs".
      },
      fontFamily: {
        // I'll stick to default sans for now unless I see a specific font in instructions.
        // "Google Fonts like Inter, Roboto, or Outfit" recommended by system.
        // I'll add Inter via Google Fonts in index.html later.
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

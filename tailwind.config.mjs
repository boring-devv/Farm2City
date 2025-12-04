/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        plantainCream: "#FFF9ED",
        marketSand: "#F3EAD5",
        earthBrown: "#2E2417",
        freshGreen: "#6AA84F",
        tomatoRed: "#C24731",
        milletGrey: "#D6D6D6",
      },
      fontFamily: {
        heading: ["'Playfair Display'", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        label: ["'DM Mono'", "monospace"],
      },
      boxShadow: {
        soft: "0 12px 30px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};

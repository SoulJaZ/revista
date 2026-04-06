export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        fondo: "#f5f1e8",
        tinta: "#1a1a1a",
        vino: "#7b2c2c",
        oliva: "#6b705c",
        dorado: "#c9a96e",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "serif"],
        body: ["'Lora'", "serif"],
        sans: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
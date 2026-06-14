/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "night": {
          900: "#0a0e1a",
          800: "#101729",
          700: "#161f38",
          600: "#1d2944",
          500: "#253458",
        },
        "swamp": {
          900: "#1a2417",
          700: "#2c3a24",
          500: "#3d4f30",
          400: "#5a6b42",
        },
        "gold": {
          900: "#6b4f12",
          700: "#9a7210",
          500: "#c9a227",
          400: "#e0bf5e",
          300: "#f0d98a",
          200: "#f7e9b6",
        },
        "ember": {
          600: "#b8492f",
          500: "#d65a3a",
          400: "#e87a5a",
        },
        "parchment": "#e8dcc0",
      },
      fontFamily: {
        "manuscript": ["Cormorant Garamond", "PT Serif", "Georgia", "serif"],
        "heading": ["Playfair Display", "Cormorant Garamond", "serif"],
        "body": ["PT Serif", "Georgia", "serif"],
        "accent": ["Marck Script", "cursive"],
      },
      animation: {
        "flicker": "flicker 3s ease-in-out infinite",
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "twinkle": "twinkle 3s ease-in-out infinite",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1", filter: "brightness(1)" },
          "45%": { opacity: "0.85", filter: "brightness(1.15)" },
          "55%": { opacity: "0.9", filter: "brightness(0.95)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "1" },
        },
      },
      backgroundImage: {
        "radial-glow": "radial-gradient(circle at center, rgba(201,162,39,0.15) 0%, transparent 70%)",
      },
    },
  },
  plugins: [],
};

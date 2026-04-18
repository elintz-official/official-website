module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f5f7eb",
          100: "#e5ecd0",
          200: "#cad89b",
          300: "#afc467",
          400: "#95af37",
          500: "#728b21",
          600: "#596c18",
          700: "#414d12",
          800: "#2a330b",
          900: "#171c06"
        },
        ink: "#101314",
        mist: "#eef2ef",
        ember: "#ff7a18"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(16, 19, 20, 0.12)"
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top left, rgba(255,255,255,0.18), transparent 28%), linear-gradient(135deg, #101314, #2a330b 58%, #596c18)"
      }
    }
  },
  plugins: []
};

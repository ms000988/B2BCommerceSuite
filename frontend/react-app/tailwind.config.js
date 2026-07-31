module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#DB4444",
        dark: "#000000",
        light: "#FFFFFF",
        muted: "#F5F5F5",
        text: "#FAFAFA",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 10px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};
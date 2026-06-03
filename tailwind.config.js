/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        shell: "#f7f7f8",
        line: "#e7e7e8",
        panel: "#ffffff",
        sidebar: "#f7f7f8",
        muted: "#6b6b6f",
        accent: {
          lilac: "#c8b5ff",
          peach: "#ffd1ba",
          teal: "#61d6c4",
        },
      },
      boxShadow: {
        soft: "0 8px 24px rgba(17, 17, 17, 0.04)",
        float: "0 16px 40px rgba(17, 17, 17, 0.08)",
      },
      fontFamily: {
        sans: ["Sora", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

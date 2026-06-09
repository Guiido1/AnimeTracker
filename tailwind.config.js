/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./features/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#101419",
        panel: "#ffffff",
        line: "#dfe6ef",
        brand: "#2563eb",
        mint: "#12b981",
        coral: "#f9735b"
      }
    }
  },
  plugins: []
};

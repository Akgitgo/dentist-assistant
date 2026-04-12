/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0d1117",
        surface: { DEFAULT: "#161d2b", 2: "#1c2537", 3: "#232e42" },
        em: { 300: "#6ee7b7", 400: "#34d399", 500: "#10b981", 600: "#059669" },
      },
      fontFamily: {
        display: ["'Fraunces'", "Georgia", "serif"],
        body:    ["'Cabinet Grotesk'", "system-ui", "sans-serif"],
        mono:    ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};

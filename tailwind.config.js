/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        maroon: {
          950: "#120308",
          900: "#1e0610",
          800: "#2d0917",
          700: "#420d21",
          600: "#5e122e",
        },
        neon: {
          pink: "#ff2e6e",
          red: "#e11d48",
          rose: "#fb7185",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        "neon-sm": "0 0 18px rgba(255, 46, 110, 0.22)",
        "neon-md": "0 0 32px rgba(255, 46, 110, 0.30)",
        "neon-lg": "0 0 55px rgba(225, 29, 72, 0.36)",
      },
      animation: {
        "pulse-slow": "pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

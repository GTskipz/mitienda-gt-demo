/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",
        secondary: "#16a34a",
        urban: "#0f172a",
        opportunity: "#f59e0b",
        "app-bg": "#f8fafc",
        card: "#ffffff"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15, 23, 42, 0.08)",
        glow: "0 0 34px rgba(37, 99, 235, 0.22)"
      }
    }
  },
  plugins: []
};

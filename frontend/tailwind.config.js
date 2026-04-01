/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      boxShadow: {
        health: "0 0 0 1px rgba(20,184,166,.12), 0 18px 60px rgba(0,0,0,.55)"
      },
      borderRadius: { panel: "28px" }
    },
  },
  plugins: [],
}

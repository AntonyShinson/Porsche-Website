/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        graphite: "#111214",
        onyx: "#0b0c0e",
        accent: "#E10600",
        silver: "#C0C0C0",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Montserrat", "Inter", "system-ui", "sans-serif"],
        amsterdamItalic: ["AmsterdamFourItalic", "sans-serif"],
      },
      boxShadow: {
        'soft': "0 10px 30px rgba(0,0,0,0.45)",
      },
      backgroundImage: {
        'carbon': "radial-gradient(1000px 400px at 50% -20%, rgba(225,6,0,0.18), transparent 35%), radial-gradient(500px 400px at 90% 10%, rgba(255,255,255,0.08), transparent 40%), radial-gradient(600px 400px at 10% 20%, rgba(255,255,255,0.05), transparent 40%)",
        'grid': "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid': "32px 32px",
      }
    },
  },
  plugins: [],
}

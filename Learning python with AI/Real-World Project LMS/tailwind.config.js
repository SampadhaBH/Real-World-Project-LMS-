/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "SF Pro Text", "sans-serif"]
      },
      colors: {
        brand: {
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca"
        }
      }
    }
  },
  plugins: []
};

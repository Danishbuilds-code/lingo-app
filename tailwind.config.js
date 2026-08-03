/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#14110f",
          900: "#1f1b17",
          800: "#332c25",
          700: "#4a3f34",
        },
        parchment: {
          50: "#fbf8f1",
          100: "#f4eee0",
          200: "#e8ddc4",
        },
        signal: {
          500: "#c1552c",
          600: "#a4451f",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Source Sans 3'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 1px 1px, rgba(20,17,15,0.06) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { pixel: ['"Pixelify Sans"', "monospace"] },
      colors: {
        kuromi: {
          bg: "#1c1c1c",
          side: "#262626",
          bubble: "#0d0d0d",
          lilac: "#c9a0dc",
          active: "#a56aa5",
          pink: "#f4a6c8",
          periwinkle: "#a9a8e8",
        },
      },
    },
  },
  plugins: [],
};
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["../menu/templates/**/*.html"], // scan all templates
  theme: {
    extend: {
      fontFamily: {
        vibes: ["'Great Vibes'", "cursive"], // note quotes
      },
    },
  },
  plugins: [],
};

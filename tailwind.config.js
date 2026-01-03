// tailwind.config.js
module.exports = {
  darkMode: 'class', // very important
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        baloo: ["'Baloo Paaji 2'", 'cursive'],
      },
    },
  },
  plugins: [],
};

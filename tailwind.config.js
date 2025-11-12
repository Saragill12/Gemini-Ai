// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [],
//   theme: {
//     extend: {
//       colors: {
//    colors: {
//         bgPrimaryColor: "var(--bg)",
//         bgSecondaryColor: "var(--bgSecondary)",
//         softTextColor: "var(--softTextColor)"}
// }

//     },
//   },
//   plugins: [],
// }

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgPrimaryColor: "var(--bgPrimaryColor)",
        bgSecondaryColor: "var(--bgSecondaryColor)",
        softTextColor: "var(--softTextColor)",
      },
      fontFamily: {
        sans: "var(--font-sans)",
        mono: "var(--font-mono)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

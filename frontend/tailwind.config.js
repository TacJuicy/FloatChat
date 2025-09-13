// tailwind.config.js
module.exports = {
    darkMode: "class", // enable class-based dark mode
    content: [
      "./app/**/*.{js,jsx,ts,tsx}",
      "./components/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          lightblue: "#3B82F6", // Tailwind blue-500
          darkblue: "#1E3A8A",  // Tailwind blue-900
        },
      },
    },
    plugins: [],
  };
  
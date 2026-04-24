import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#1b141c",
        primary: "#f39a73",
        accent: "#c36aa6",
      },
    },
  },
  plugins: [],
};

export default config;

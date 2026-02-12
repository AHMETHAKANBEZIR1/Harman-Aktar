import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1B4332",
        secondary: "#D8E2DC",
        accent: "#B07D62",
        background: "#FCF9F2",
      },
    },
  },
  plugins: [],
};

export default config;


import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0E1116",
        slate: "#4F7385",
        "slate-deep": "#3B5A6B",
        mist: "#A9B0B4",
        ice: "#DCEBF5",
        page: "#E4E3E1",
        card: "#F4F4F3",
        muted: "#6B6F76",
      },
      fontFamily: {
        sans: ["var(--font-inter-tight)", "system-ui", "sans-serif"],
        brand: ["var(--font-brand)", "cursive"],
      },
    },
  },
  plugins: [],
};

export default config;

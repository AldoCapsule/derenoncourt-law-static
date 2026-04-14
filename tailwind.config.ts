import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1B2A4A",
          light: "#2A3D6A",
          dark: "#111D35",
        },
        gold: {
          DEFAULT: "#C8963E",
          light: "#D4AC6A",
          dark: "#A67B2E",
        },
        teal: {
          DEFAULT: "#2A7D7B",
          dark: "#1F6B69",
          light: "#3A9D9B",
        },
        offwhite: "#FAFAF8",
        charcoal: "#2D2D2D",
      },
      fontFamily: {
        serif: ["DM Serif Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;

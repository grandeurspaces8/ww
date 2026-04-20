import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cairo: ["Cairo", "sans-serif"],
      },
      colors: {
        brand: {
          blue: "#005B9A",
          "blue-dark": "#003D6B",
          "blue-light": "#E8F4FF",
          gold: "#C8A84B",
        },
      },
    },
  },
  plugins: [],
};
export default config;

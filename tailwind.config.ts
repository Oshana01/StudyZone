import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        oraxBlack: '#0a0a0a',
        oraxWhite: '#f5f5f5',
        oraxTeal: '#0f766e',
      }
    },
  },
  plugins: [],
};
export default config;
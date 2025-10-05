import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: '#0B0F14',
        card: '#0E131A',
        glass: 'rgba(255, 255, 255, 0.08)',
        neon: {
          blue: '#4FC3F7',
          purple: '#9C7BFF',
          green: '#6EE7B7',
        },
      },
      backdropBlur: {
        glass: '10px',
      },
    },
  },
  plugins: [],
};
export default config;

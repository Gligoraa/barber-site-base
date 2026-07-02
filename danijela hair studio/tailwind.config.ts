import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-cormorant)", "ui-serif", "Georgia", "serif"]
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)"
      },
      boxShadow: {
        glow: "0 20px 60px rgba(168, 97, 110, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;

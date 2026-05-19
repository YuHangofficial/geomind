import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        command: {
          panel: "rgba(7, 12, 22, 0.78)",
          line: "rgba(125, 211, 252, 0.28)",
          cyan: "#67e8f9",
          amber: "#fbbf24",
          red: "#fb7185",
          green: "#34d399"
        }
      },
      boxShadow: {
        panel: "0 18px 80px rgba(0, 0, 0, 0.42)"
      },
      fontFamily: {
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "Consolas", "monospace"]
      }
    }
  },
  plugins: []
};

export default config;
